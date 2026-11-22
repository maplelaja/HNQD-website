CREATE TABLE IF NOT EXISTS editor_sessions (token TEXT PRIMARY KEY, csrf TEXT NOT NULL, expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS editor_attempts (key TEXT PRIMARY KEY, count INTEGER NOT NULL, expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS news_posts (id TEXT PRIMARY KEY, path TEXT UNIQUE NOT NULL, language TEXT NOT NULL, draft TEXT NOT NULL, published TEXT, created TEXT NOT NULL, updated TEXT NOT NULL, published_at TEXT, published_updated TEXT, revision INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS news_images (id TEXT PRIMARY KEY, post_id TEXT NOT NULL REFERENCES news_posts(id), mime TEXT NOT NULL, data BLOB NOT NULL, created TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS news_images_post ON news_images(post_id);
CREATE INDEX IF NOT EXISTS news_posts_language ON news_posts(language, published_at);
