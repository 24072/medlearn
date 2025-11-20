const express = require('express');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.post('/submit', auth, (req, res) => {
  res.json({ success: true, message: 'Quiz submitted' });
});

router.get('/leaderboard', auth, (req, res) => {
  res.json({ success: true, leaderboard: [] });
});

router.get('/:id', auth, (req, res) => {
  res.json({ success: true, quiz: null });
});

module.exports = router;
