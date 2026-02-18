-- Update the 4 campers to the hardcoded names (Maya, Liam, Sofia, Noah) with usernames and emojis.
-- Run this after schema/migration so the table has id 1–4.
UPDATE users SET email = 'maya@example.com',  name = 'Maya Johnson',   username = 'VelociMaya', emoji = '🦕' WHERE id = 1;
UPDATE users SET email = 'liam@example.com',  name = 'Liam Chen',       username = 'TriceraLiam', emoji = '🦖' WHERE id = 2;
UPDATE users SET email = 'sofia@example.com', name = 'Sofia Ramirez',  username = 'StegoSofia', emoji = '🦴' WHERE id = 3;
UPDATE users SET email = 'noah@example.com',  name = 'Noah Williams',   username = 'RexNoah', emoji = '🌋' WHERE id = 4;
