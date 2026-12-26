const jsonHeaders = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

const visitorCookie = "bloogsite_feedback_id";
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const displayNameLimit = 40;
const commentLimit = 2000;

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...jsonHeaders, ...extraHeaders },
  });
}

function getVisitorId(request) {
  const cookieHeader = request.headers.get("Cookie") || "";
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${visitorCookie}=([a-f0-9-]{36})(?:;|$)`, "i"));
  return match ? match[1].toLowerCase() : crypto.randomUUID();
}

function cookieHeader(id, url) {
  const secure = url.protocol === "https:" ? "; Secure" : "";
  return `${visitorCookie}=${id}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax${secure}`;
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

async function readCounts(db, slug) {
  const [likes, shares, comments] = await Promise.all([
    db.prepare("SELECT COUNT(*) AS total FROM article_likes WHERE post_slug = ?").bind(slug).first(),
    db.prepare("SELECT COUNT(*) AS total FROM article_shares WHERE post_slug = ?").bind(slug).first(),
    db.prepare("SELECT COUNT(*) AS total FROM article_comments WHERE post_slug = ?").bind(slug).first(),
  ]);
  return {
    likes: Number(likes?.total || 0),
    shares: Number(shares?.total || 0),
    comments: Number(comments?.total || 0),
  };
}

async function verifyTurnstile(token, request, env) {
  if (!env.TURNSTILE_SECRET_KEY || !token || typeof token !== "string" || token.length > 2048) return false;
  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret: env.TURNSTILE_SECRET_KEY,
        response: token,
        remoteip: request.headers.get("CF-Connecting-IP") || undefined,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return false;
    const result = await response.json();
    const requestHost = new URL(request.url).hostname.toLowerCase();
    return result.success === true && String(result.hostname || "").toLowerCase() === requestHost;
  } catch {
    return false;
  }
}

export async function onRequestGet({ request, env, params }) {
  const slug = String(params.slug || "");
  if (!slugPattern.test(slug)) return json({ error: "Invalid article." }, 400);
  if (!env.FEEDBACK_DB) return json({ error: "Article feedback is not configured yet." }, 503);

  try {
    const counts = await readCounts(env.FEEDBACK_DB, slug);
    const result = await env.FEEDBACK_DB.prepare(
      `WITH root_comments AS (
        SELECT id, created_at
        FROM article_comments
        WHERE post_slug = ? AND parent_comment_id IS NULL
        ORDER BY created_at DESC
        LIMIT 50
      )
      SELECT comment.id, comment.display_name AS displayName, comment.body,
        comment.created_at AS createdAt, comment.parent_comment_id AS parentCommentId,
        comment.author_role AS authorRole
      FROM article_comments AS comment
      JOIN root_comments AS root
        ON comment.id = root.id OR comment.parent_comment_id = root.id
      ORDER BY root.created_at DESC, comment.created_at ASC`,
    ).bind(slug).all();
    const id = getVisitorId(request);
    const liked = await env.FEEDBACK_DB.prepare(
      "SELECT 1 AS liked FROM article_likes WHERE post_slug = ? AND visitor_id = ?",
    ).bind(slug, id).first();
    return json({ counts, comments: result.results || [], liked: Boolean(liked) }, 200, {
      "Set-Cookie": cookieHeader(id, new URL(request.url)),
    });
  } catch {
    return json({ error: "Feedback could not be loaded right now." }, 503);
  }
}

export async function onRequestPost({ request, env, params }) {
  const slug = String(params.slug || "");
  if (!slugPattern.test(slug)) return json({ error: "Invalid article." }, 400);
  if (!validOrigin(request)) return json({ error: "Request origin is not allowed." }, 403);
  if (!env.FEEDBACK_DB) return json({ error: "Article feedback is not configured yet." }, 503);

  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).length > 6000) return json({ error: "That request is too large." }, 413);
  let payload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  const id = getVisitorId(request);
  const cookie = { "Set-Cookie": cookieHeader(id, new URL(request.url)) };
  const db = env.FEEDBACK_DB;

  try {
    if (payload.action === "like") {
      const existing = await db.prepare(
        "SELECT 1 AS liked FROM article_likes WHERE post_slug = ? AND visitor_id = ?",
      ).bind(slug, id).first();
      if (existing) {
        await db.prepare("DELETE FROM article_likes WHERE post_slug = ? AND visitor_id = ?").bind(slug, id).run();
      } else {
        await db.prepare("INSERT INTO article_likes (post_slug, visitor_id) VALUES (?, ?)").bind(slug, id).run();
      }
      return json({ counts: await readCounts(db, slug), liked: !existing }, 200, cookie);
    }

    if (payload.action === "share") {
      const today = new Date().toISOString().slice(0, 10);
      await db.prepare(
        "INSERT INTO article_shares (id, post_slug, visitor_id, shared_day) VALUES (?, ?, ?, ?) ON CONFLICT (post_slug, visitor_id, shared_day) DO NOTHING",
      ).bind(crypto.randomUUID(), slug, id, today).run();
      return json({ counts: await readCounts(db, slug) }, 200, cookie);
    }

    if (payload.action === "comment") {
      const body = typeof payload.body === "string" ? payload.body.trim() : "";
      const displayName = typeof payload.displayName === "string"
        ? payload.displayName.trim().slice(0, displayNameLimit)
        : "";
      if (body.length < 3 || body.length > commentLimit) {
        return json({ error: `Comments must be between 3 and ${commentLimit} characters.` }, 400, cookie);
      }
      if (!await verifyTurnstile(payload.turnstileToken, request, env)) {
        return json({ error: "Verification failed. Please try the security check again." }, 400, cookie);
      }

      const recent = await db.prepare(
        "SELECT COUNT(*) AS total FROM article_comments WHERE visitor_id = ? AND created_at > strftime('%Y-%m-%dT%H:%M:%fZ', 'now', '-1 day')",
      ).bind(id).first();
      if (Number(recent?.total || 0) >= 5) {
        return json({ error: "You have reached the comment limit for today. Please try again tomorrow." }, 429, cookie);
      }
      const justPosted = await db.prepare(
        "SELECT 1 AS recent FROM article_comments WHERE visitor_id = ? AND created_at > strftime('%Y-%m-%dT%H:%M:%fZ', 'now', '-1 minute') LIMIT 1",
      ).bind(id).first();
      if (justPosted) return json({ error: "Please wait a minute before posting another comment." }, 429, cookie);

      const comment = {
        id: crypto.randomUUID(),
        displayName: displayName || "Anonymous reader",
        body,
        createdAt: new Date().toISOString(),
        parentCommentId: null,
        authorRole: "reader",
      };
      await db.prepare(
        "INSERT INTO article_comments (id, post_slug, visitor_id, display_name, body) VALUES (?, ?, ?, ?, ?)",
      ).bind(comment.id, slug, id, comment.displayName, comment.body).run();
      return json({ comment, counts: await readCounts(db, slug) }, 201, cookie);
    }

    return json({ error: "Unknown feedback action." }, 400, cookie);
  } catch {
    return json({ error: "Your feedback could not be saved right now." }, 503, cookie);
  }
}
