const express = require('express');
const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = process.env.PORT || 3000;
const dataDir = process.env.DATA_DIR || path.join(__dirname, 'data');
fs.mkdirSync(dataDir, { recursive: true });
const dbPath = path.join(dataDir, 'submissions.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error(`Failed to open SQLite at ${dbPath}:`, err.message);
    process.exit(1);
  }
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      session_id TEXT NOT NULL,
      initial_decision TEXT,
      primary_choice TEXT,
      outdoor_choice TEXT,
      email TEXT NOT NULL,
      note TEXT,
      journey_json TEXT NOT NULL,
      user_agent TEXT,
      created_at TEXT NOT NULL
    )
  `);
});

app.use(express.json({ limit: '200kb' }));
app.use(express.static(__dirname));

function sanitize(value, fallback = '') {
  if (value === undefined || value === null) return fallback;
  return String(value).trim();
}

function mapRow(row) {
  return {
    id: row.id,
    sessionId: row.session_id,
    initialDecision: row.initial_decision,
    primaryChoice: row.primary_choice,
    outdoorChoice: row.outdoor_choice,
    email: row.email,
    note: row.note,
    journey: JSON.parse(row.journey_json || '[]'),
    userAgent: row.user_agent,
    createdAt: row.created_at
  };
}

app.post('/api/submissions', (req, res) => {
  const body = req.body || {};

  const sessionId = sanitize(body.sessionId);
  const initialDecision = sanitize(body.initialDecision || 'yes');
  const primaryChoice = sanitize(body.primaryChoice);
  const outdoorChoice = sanitize(body.outdoorChoice);
  const email = sanitize(body.email).toLowerCase();
  const note = sanitize(body.note);
  const userAgent = sanitize(req.headers['user-agent']);
  const createdAt = new Date().toISOString();

  const journey = Array.isArray(body.journey) ? body.journey : [];
  const journeyJson = JSON.stringify(journey.slice(0, 200));

  if (!sessionId || !email) {
    return res.status(400).json({ error: 'missing_required_fields' });
  }

  const sql = `
    INSERT INTO submissions (
      session_id, initial_decision, primary_choice, outdoor_choice,
      email, note, journey_json, user_agent, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(
    sql,
    [
      sessionId,
      initialDecision,
      primaryChoice,
      outdoorChoice,
      email,
      note,
      journeyJson,
      userAgent,
      createdAt
    ],
    function onInsert(err) {
      if (err) {
        return res.status(500).json({ error: 'insert_failed' });
      }

      return res.status(201).json({ ok: true, id: this.lastID });
    }
  );
});

app.get('/api/submissions', (req, res) => {
  db.all('SELECT * FROM submissions ORDER BY id DESC', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'query_failed' });
    }
    return res.json(rows.map(mapRow));
  });
});

function escapeCsv(value) {
  const text = value === null || value === undefined ? '' : String(value);
  if (text.includes('"') || text.includes(',') || text.includes('\n')) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

app.get('/api/submissions.csv', (req, res) => {
  db.all('SELECT * FROM submissions ORDER BY id DESC', (err, rows) => {
    if (err) {
      return res.status(500).send('query_failed');
    }

    const header = [
      'id',
      'created_at',
      'session_id',
      'initial_decision',
      'primary_choice',
      'outdoor_choice',
      'email',
      'note',
      'journey_json'
    ];

    const lines = [header.join(',')];
    rows.forEach((row) => {
      const line = [
        row.id,
        row.created_at,
        row.session_id,
        row.initial_decision,
        row.primary_choice,
        row.outdoor_choice,
        row.email,
        row.note,
        row.journey_json
      ].map(escapeCsv).join(',');
      lines.push(line);
    });

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="submissions.csv"');
    return res.send(lines.join('\n'));
  });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`dateornot server running on http://localhost:${PORT}`);
});
