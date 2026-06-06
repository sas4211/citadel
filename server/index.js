import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import db from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS and body parsing
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static assets from front-end build directory
const distPath = path.resolve(__dirname, '../dist');
app.use(express.static(distPath));

// Logger middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// API Routes

// 1. Post Lead Capture (Free Assessment Form)
// Original URL: https://readdy.ai/api/form/d8h8mc1hmtkvo7bfqhj0
app.post('/api/form/d8h8mc1hmtkvo7bfqhj0', (req, res) => {
  const { name, email, phone, property_type, address, concern, message, selected_reason } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({ error: 'Name, email, and phone are required.' });
  }

  const query = `
    INSERT INTO leads (name, email, phone, property_type, address, concern, message, selected_reason)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;
  const params = [name, email, phone, property_type || null, address || null, concern || null, message || null, selected_reason || null];

  db.run(query, params, function(err) {
    if (err) {
      console.error('Database insertion error:', err.message);
      return res.status(500).json({ error: 'Internal database error' });
    }
    console.log(`Lead saved with ID: ${this.lastID}`);
    res.json({ success: true, id: this.lastID });
  });
});

// 2. Post Free Estimate Request (Contact/Get in Touch Form)
// Original URL: https://readdy.ai/api/form/d8h85fj700fk75v2061g
app.post('/api/form/d8h85fj700fk75v2061g', (req, res) => {
  const { first_name, last_name, email, phone, service, address, message } = req.body;

  if (!first_name || !last_name || !email) {
    return res.status(400).json({ error: 'First name, last name, and email are required.' });
  }

  const query = `
    INSERT INTO estimates (first_name, last_name, email, phone, service, address, message)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  const params = [first_name, last_name, email, phone || null, service || null, address || null, message || null];

  db.run(query, params, function(err) {
    if (err) {
      console.error('Database insertion error:', err.message);
      return res.status(500).json({ error: 'Internal database error' });
    }
    console.log(`Estimate request saved with ID: ${this.lastID}`);
    res.json({ success: true, id: this.lastID });
  });
});

// 3. Get Leads list
app.get('/api/leads', (req, res) => {
  const query = `SELECT * FROM leads ORDER BY created_at DESC`;
  db.all(query, [], (err, rows) => {
    if (err) {
      console.error('Error fetching leads:', err.message);
      return res.status(500).json({ error: 'Internal database error' });
    }
    res.json(rows);
  });
});

// 4. Get Estimates list
app.get('/api/estimates', (req, res) => {
  const query = `SELECT * FROM estimates ORDER BY created_at DESC`;
  db.all(query, [], (err, rows) => {
    if (err) {
      console.error('Error fetching estimates:', err.message);
      return res.status(500).json({ error: 'Internal database error' });
    }
    res.json(rows);
  });
});

// Single Page Application fallback: serve index.html for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running in production mode on http://localhost:${PORT}`);
});
