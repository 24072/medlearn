const express = require('express');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, (req, res) => {
  res.json({ success: true, message: 'Lessons endpoint' });
});

router.get('/:id', auth, (req, res) => {
  res.json({ success: true, message: 'Get lesson' });
});

router.post('/', auth, (req, res) => {
  res.json({ success: true, message: 'Create lesson' });
});

module.exports = router;
