const express = require('express');
const axios = require('axios');

const router = express.Router();

// VULN (demo): server-side request forgery - fetches any URL the client supplies
router.get('/menu-image', async (req, res) => {
  try {
    const response = await axios.get(req.query.url, { responseType: 'arraybuffer' });
    res.set('Content-Type', response.headers['content-type']);
    res.send(response.data);
  } catch (e) {
    res.status(502).json({ error: 'could not fetch image' });
  }
});

module.exports = router;
