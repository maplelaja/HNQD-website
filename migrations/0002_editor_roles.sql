-- Add role data without changing the old session table or existing editor sessions.
CREATE TABLE IF NOT EXISTS editor_session_roles (
  token TEXT PRIMARY KEY,
  username TEXT NOT NULL CHECK (username IN ('editor', 'vnwriter'))
);
