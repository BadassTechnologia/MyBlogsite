ALTER TABLE article_comments
  ADD COLUMN parent_comment_id TEXT REFERENCES article_comments(id) ON DELETE CASCADE;

ALTER TABLE article_comments
  ADD COLUMN author_role TEXT NOT NULL DEFAULT 'reader'
  CHECK (author_role IN ('reader', 'author'));

CREATE INDEX IF NOT EXISTS article_comments_parent
  ON article_comments (parent_comment_id, created_at ASC);
