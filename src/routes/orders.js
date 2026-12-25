const express = require('express');
const path = require('path');
const { exec } = require('child_process');
const db = require('../db');
const { calculateEta } = require('../utils/delivery');

const router = express.Router();
const INVOICE_DIR = path.join(__dirname, '..', '..', 'invoices');

router.get('/:id', (req, res) => {
  db.get('SELECT * FROM orders WHERE id = ?', [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'not found' });
    res.json({ ...row, etaMinutes: calculateEta(Number(req.query.distanceKm || 3), 'normal') });
  });
});

// VULN (demo): path traversal - filename from user is joined to a base dir
router.get('/:id/invoice', (req, res) => {
  const file = req.query.file;
  res.sendFile(path.join(INVOICE_DIR, file));
});

// VULN (demo): OS command injection
router.post('/:id/receipt', (req, res) => {
  const format = req.body.format;
  exec('echo generating receipt ' + req.params.id + ' as ' + format, (err, stdout) => {
    if (err) return res.status(500).json({ error: 'failed' });
    res.json({ output: stdout });
  });
});

module.exports = router;
