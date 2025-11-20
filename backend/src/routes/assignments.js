const express = require('express');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.post('/submit', auth, (req, res) => {
  res.json({ success: true, message: 'Assignment submitted' });
});

router.get('/my-assignments', auth, (req, res) => {
  res.json({ success: true, assignments: [] });
});

module.exports = router;
