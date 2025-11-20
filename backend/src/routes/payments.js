const express = require('express');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.post('/create-payment', auth, (req, res) => {
  res.json({ success: true, message: 'Payment initiated' });
});

router.post('/webhook', (req, res) => {
  res.json({ success: true });
});

router.get('/history', auth, (req, res) => {
  res.json({ success: true, transactions: [] });
});

module.exports = router;
