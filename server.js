const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// PostgreSQL setup
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'vk_group',
  password: '{}', // <-- REPLACE with your password
  port: 5432,
});

// Ensure table exists
pool.query(`
  CREATE TABLE IF NOT EXISTS contacts (
    "ID" SERIAL PRIMARY KEY,
    "NAME" VARCHAR(100),
    "EMAIL" VARCHAR(100),
    "MESSAGE" TEXT
  )
`);

app.post('/submit-contact', async (req, res) => {
  // Debug: print incoming body
  console.log('Body received:', req.body);
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.json({ success: false, message: 'All fields are required.' });
  }

  try {
    await pool.query(
      'INSERT INTO contacts ("NAME", "EMAIL", "MESSAGE") VALUES ($1, $2, $3)',
      [name, email, message]
    );
    res.json({ success: true, message: 'Message submitted successfully!' });
  } catch (err) {
    console.error('DB ERROR:', err.message);
    res.json({ success: false, message: 'Database error: ' + err.message });
  }
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
