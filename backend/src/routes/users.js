const express = require('express');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.get('/profile', auth, (req, res) => {
  res.json({ success: true, user: null });
});

router.put('/profile', auth, (req, res) => {
  res.json({ success: true, message: 'Profile updated' });
});

router.get('/certificates', auth, (req, res) => {
  res.json({ success: true, certificates: [] });
});

module.exports = router;
