const express = require('express');
const moment = require('moment');
const db = require('../db');

const router = express.Router();

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS coupons (code TEXT, discount REAL, expires TEXT)`);
  db.run(`INSERT INTO coupons VALUES ('FIRST50', 0.5, '2030-12-31'), ('FLAT100', 100, '2030-12-31')`);
});

router.get('/validate', (req, res) => {
  const code = req.query.code;
  db.get("SELECT * FROM coupons WHERE code = '" + code + "'", [], (err, coupon) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!coupon) return res.status(404).json({ error: 'invalid coupon' });
    const expired = moment(coupon.expires).isBefore(moment());
    res.json({ code: coupon.code, discount: coupon.discount, expired });
  });
});

module.exports = router;
