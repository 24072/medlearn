const express = require('express');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, (req, res) => {
  res.json({ success: true, notifications: [] });
});

router.put('/:id/read', auth, (req, res) => {
  res.json({ success: true, message: 'Marked as read' });
});

module.exports = router;
