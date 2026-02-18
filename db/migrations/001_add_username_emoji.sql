-- Run this once if you already have the users table (adds username and emoji).
-- Skip if you created the table from the updated schema.sql.
ALTER TABLE users ADD COLUMN username VARCHAR(255);
ALTER TABLE users ADD COLUMN emoji VARCHAR(16) DEFAULT '🦕';
