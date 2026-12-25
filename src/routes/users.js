const express = require('express');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const db = require('../db');
const { deepMerge } = require('../utils/merge');

const router = express.Router();

// VULN (demo): hard-coded credential used to sign tokens
const JWT_SECRET = 'quickbite-super-secret-key-2019';

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  // VULN (demo): weak, unsalted hashing (MD5)
  const hash = crypto.createHash('md5').update(password).digest('hex');
  db.get('SELECT * FROM users WHERE email = ? AND password = ?', [email, hash], (err, user) => {
    if (err || !user) return res.status(401).json({ error: 'invalid credentials' });
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET);
    res.json({ token });
  });
});

router.get('/me', (req, res) => {
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  // VULN (demo): token decoded but never verified
  const claims = jwt.decode(token);
  if (!claims) return res.status(401).json({ error: 'unauthorized' });
  res.json(claims);
});

// VULN (demo): prototype pollution via unsafe deep merge of user input
router.put('/preferences', (req, res) => {
  const prefs = deepMerge({ theme: 'light', vegOnly: false }, req.body);
  res.json(prefs);
});

module.exports = router;
