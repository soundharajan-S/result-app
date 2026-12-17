const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const app = express();

app.use(express.json());
app.use(express.static('public'));

// 1. Database Create Pannu
const db = new sqlite3.Database('database.db');
db.run(`CREATE TABLE IF NOT EXISTS results (
  regno TEXT PRIMARY KEY,
  name TEXT,
  tamil INTEGER,
  english INTEGER,
  maths INTEGER
)`);

// 2. Data Insert Pannu - Admin Maathiri
// Ithula thaan nee result data poduva
db.run(`INSERT OR REPLACE INTO results VALUES ('12345', 'Soundharajan', 95, 88, 99)`);
db.run(`INSERT OR REPLACE INTO results VALUES ('12346', 'Macha', 78, 82, 90)`);

// 3. Frontend la irunthu Register Number varum, Result ah anuppu
app.get('/api/result/:regno', (req, res) => {
  db.get('SELECT * FROM results WHERE regno = ?', [req.params.regno], (err, row) => {
    if (!row) return res.json({ error: 'Register Number Not Found!' });
    res.json(row);
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server Running on ' + PORT));
