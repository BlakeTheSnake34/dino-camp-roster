import 'dotenv/config';
import express from 'express';
import { query } from './db.js';

const app = express();
const PORT = process.env.PORT ?? 3001;

app.use(express.json());

app.get('/health', async (_req, res) => {
  try {
    await query('SELECT 1');
    res.json({ status: 'ok', database: 'connected', timestamp: new Date().toISOString() });
  } catch (err) {
    res.status(503).json({ status: 'error', database: 'disconnected', error: err.message });
  }
});

app.get('/api', (_req, res) => {
  res.json({ message: 'Dino Camp Roster API' });
});

app.get('/api/users', async (_req, res) => {
  try {
    const { rows } = await query('SELECT id, email, name, username, emoji, created_at FROM users ORDER BY id');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/users/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) return res.status(400).json({ error: 'Invalid user id' });
  const { name, username } = req.body;
  const updates = [];
  const values = [];
  let paramIndex = 1;
  if (name !== undefined) {
    updates.push(`name = $${paramIndex++}`);
    values.push(name);
  }
  if (username !== undefined) {
    updates.push(`username = $${paramIndex++}`);
    values.push(username);
  }
  if (updates.length === 0) return res.status(400).json({ error: 'Provide name and/or username' });
  values.push(id);
  try {
    const { rows } = await query(
      `UPDATE users SET ${updates.join(', ')} WHERE id = $${paramIndex} RETURNING id, email, name, username, emoji, created_at`,
      values
    );
    if (rows.length === 0) return res.status(404).json({ error: 'User not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
