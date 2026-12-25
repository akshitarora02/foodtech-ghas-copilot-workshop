const express = require('express');
const db = require('../db');

const router = express.Router();

router.get('/', (req, res) => {
  db.all('SELECT * FROM restaurants', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// VULN (demo): SQL injection - user input concatenated into the query
router.get('/search', (req, res) => {
  const city = req.query.city;
  const query = "SELECT * FROM restaurants WHERE city = '" + city + "'";
  db.all(query, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// VULN (demo): reflected XSS - query string echoed into HTML
router.get('/search/html', (req, res) => {
  const q = req.query.q || '';
  res.send(`<h1>Results for ${q}</h1><p>No restaurants found.</p>`);
});

module.exports = router;
