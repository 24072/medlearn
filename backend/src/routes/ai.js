const express = require('express');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.post('/ask', auth, (req, res) => {
  const { question } = req.body;
  // TODO: Integrate OpenAI/Gemini API
  res.json({ 
    success: true, 
    message: 'Question received',
    answer: 'AI response will be here'
  });
});

router.get('/chat-history', auth, (req, res) => {
  res.json({ success: true, messages: [] });
});

module.exports = router;
