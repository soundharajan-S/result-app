const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const app = express();

app.use(express.json());
app.use(express.static('public'));

// Database Create Pannu
const db = new sqlite3.Database('database.db');

// Ithu thaan mukkiyam - serialize la potta thaan table create aana aprom data pogum
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS results (
    regno TEXT PRIMARY KEY,
    name TEXT,
    tamil INTEGER,
    english INTEGER,
    maths INTEGER,
    science INTEGER,
    social science INTEGER
  )`);

  // Data Insert Pannu
  db.run(`INSERT OR REPLACE INTO results VALUES ('222206013', 'Soundharajan', 95, 88, 99, 78, 89)`);
  db.run(`INSERT OR REPLACE INTO results VALUES ('222206014', 'Macha', 78, 82, 90, 98, 67)`);
  db.run(`INSERT OR REPLACE INTO results VALUES ('222206015', 'ram', 80, 75, 85, 67, 90)`);
  db.run(`INSERT OR REPLACE INTO results VALUES ('222206016', 'raj', 80, 75, 85, 78, 89)`);
  db.run(`INSERT OR REPLACE INTO results VALUES ('222206017', 'kumar', 80, 75, 85, 98 ,79)`);
});

// Frontend la irunthu Register Number varum
app.get('/api/result/:regno', (req, res) => {
  db.get('SELECT * FROM results WHERE regno = ?', [req.params.regno], (err, row) => {
    if (err) {
      return res.json({ error: 'Database Error' });
    }
    if (!row) {
      return res.json({ error: 'Register Number Not Found!' });
    }
    res.json(row);
  });
});

// Render ku PORT important
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server Running on ' + PORT));
