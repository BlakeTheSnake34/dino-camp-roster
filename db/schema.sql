-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id         SERIAL PRIMARY KEY,
  email      VARCHAR(255) NOT NULL UNIQUE,
  name       VARCHAR(255) NOT NULL,
  username   VARCHAR(255),
  emoji      VARCHAR(16) DEFAULT '🦕',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Optional: index for lookups by email
CREATE INDEX IF NOT EXISTS idx_users_email ON users (email);
