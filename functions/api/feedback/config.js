const jsonHeaders = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

export async function onRequestGet({ env }) {
  return new Response(JSON.stringify({
    siteKey: env.TURNSTILE_SITE_KEY || null,
    feedbackEnabled: Boolean(env.FEEDBACK_DB),
    commentsEnabled: Boolean(env.FEEDBACK_DB && env.TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET_KEY),
  }), { headers: jsonHeaders });
}
