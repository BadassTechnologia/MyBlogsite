const headers = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers });
}

function decodePart(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
  return Uint8Array.from(atob(padded), (character) => character.charCodeAt(0));
}

function decodeJson(value) {
  return JSON.parse(new TextDecoder().decode(decodePart(value)));
}

async function authenticateAuthor(request, env) {
  const token = request.headers.get("Cf-Access-Jwt-Assertion");
  const team = String(env.CF_ACCESS_TEAM_DOMAIN || "").trim().replace(/\/$/, "");
  const expectedAudience = String(env.CF_ACCESS_AUD || "").trim();
  const expectedEmail = String(env.CF_ACCESS_ALLOWED_EMAIL || "").trim().toLowerCase();
  if (!token || !team || !expectedAudience || !expectedEmail) return null;

  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const payload = decodeJson(parts[1]);
    if (payload.iss !== team || String(payload.email || "").toLowerCase() !== expectedEmail) return null;
    const audience = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
    if (!audience.includes(expectedAudience) || !Number.isFinite(payload.exp) || payload.exp <= Date.now() / 1000) return null;
    if (payload.nbf && payload.nbf > Date.now() / 1000) return null;

    const keyResponse = await fetch(`${team}/cdn-cgi/access/certs`, { cf: { cacheTtl: 300 } });
    if (!keyResponse.ok) return null;
    const keySet = await keyResponse.json();
    const protectedHeader = decodeJson(parts[0]);
    if (protectedHeader.alg !== "RS256" || !protectedHeader.kid) return null;
    const jwk = (keySet.keys || []).find((key) => key.kid === protectedHeader.kid && key.kty === "RSA");
    if (!jwk) return null;

    const publicKey = await crypto.subtle.importKey(
      "jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"],
    );
    const validSignature = await crypto.subtle.verify(
      "RSASSA-PKCS1-v1_5",
      publicKey,
      decodePart(parts[2]),
      new TextEncoder().encode(`${parts[0]}.${parts[1]}`),
    );
    return validSignature ? expectedEmail : null;
  } catch {
    return null;
  }
}

function validOrigin(request) {
  const origin = request.headers.get("Origin");
  if (!origin) return true;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

function validSlug(value) {
  return typeof value === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

export async function onRequest({ request, env }) {
  const authorEmail = await authenticateAuthor(request, env);
  if (!authorEmail) return json({ error: "Author sign-in is required." }, 401);
  if (!env.FEEDBACK_DB) return json({ error: "Article feedback is not configured." }, 503);

  if (request.method === "GET") {
    try {
      const result = await env.FEEDBACK_DB.prepare(
        `WITH root_comments AS (
          SELECT id, created_at
          FROM article_comments
          WHERE parent_comment_id IS NULL
          ORDER BY created_at DESC
          LIMIT 200
        )
        SELECT comment.id, comment.post_slug AS postSlug,
          comment.display_name AS displayName, comment.body,
          comment.created_at AS createdAt,
          comment.parent_comment_id AS parentCommentId,
          comment.author_role AS authorRole
        FROM article_comments AS comment
        JOIN root_comments AS root
          ON comment.id = root.id OR comment.parent_comment_id = root.id
        ORDER BY root.created_at DESC, comment.created_at ASC`,
      ).all();
      return json({ comments: result.results || [] });
    } catch {
      return json({ error: "Comments could not be loaded." }, 503);
    }
  }

  if (request.method !== "POST") return json({ error: "Method not allowed." }, 405);
  if (!validOrigin(request)) return json({ error: "Request origin is not allowed." }, 403);

  let payload;
  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).length > 5000) return json({ error: "That request is too large." }, 413);
    payload = JSON.parse(rawBody);
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  const slug = payload && payload.postSlug;
  const parentId = payload && payload.parentCommentId;
  const body = payload && typeof payload.body === "string" ? payload.body.trim() : "";
  if (!validSlug(slug) || typeof parentId !== "string" || parentId.length > 80) {
    return json({ error: "Choose a valid reader comment to reply to." }, 400);
  }
  if (body.length < 3 || body.length > 2000) {
    return json({ error: "Replies must be between 3 and 2,000 characters." }, 400);
  }

  try {
    const parent = await env.FEEDBACK_DB.prepare(
      "SELECT id FROM article_comments WHERE id = ? AND post_slug = ? AND parent_comment_id IS NULL AND author_role = 'reader'",
    ).bind(parentId, slug).first();
    if (!parent) return json({ error: "That reader comment could not be found." }, 404);

    const comment = {
      id: crypto.randomUUID(),
      postSlug: slug,
      displayName: "Bloogsite Editorial Team",
      body,
      createdAt: new Date().toISOString(),
      parentCommentId: parentId,
      authorRole: "author",
    };
    await env.FEEDBACK_DB.prepare(
      "INSERT INTO article_comments (id, post_slug, visitor_id, display_name, body, parent_comment_id, author_role) VALUES (?, ?, ?, ?, ?, ?, 'author')",
    ).bind(comment.id, slug, "bloogsite-author", comment.displayName, body, parentId).run();
    return json({ comment }, 201);
  } catch {
    return json({ error: "Your reply could not be saved." }, 503);
  }
}
