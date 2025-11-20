const express = require('express');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.get('/my-certificates', auth, (req, res) => {
  res.json({ success: true, certificates: [] });
});

router.get('/verify/:id', (req, res) => {
  res.json({ success: true, isValid: true });
});

module.exports = router;
