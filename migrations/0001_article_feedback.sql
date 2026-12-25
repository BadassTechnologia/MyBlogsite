CREATE TABLE IF NOT EXISTS article_likes (
  post_slug TEXT NOT NULL,
  visitor_id TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  PRIMARY KEY (post_slug, visitor_id)
);

CREATE TABLE IF NOT EXISTS article_shares (
  id TEXT NOT NULL PRIMARY KEY,
  post_slug TEXT NOT NULL,
  visitor_id TEXT NOT NULL,
  shared_day TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  UNIQUE (post_slug, visitor_id, shared_day)
);

CREATE TABLE IF NOT EXISTS article_comments (
  id TEXT NOT NULL PRIMARY KEY,
  post_slug TEXT NOT NULL,
  visitor_id TEXT NOT NULL,
  display_name TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS article_comments_recent
  ON article_comments (post_slug, created_at DESC);

CREATE INDEX IF NOT EXISTS article_comments_by_visitor
  ON article_comments (visitor_id, created_at DESC);
