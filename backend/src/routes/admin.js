const express = require('express');
const { auth, adminOnly } = require('../middleware/auth');

const router = express.Router();

router.get('/dashboard', auth, adminOnly, (req, res) => {
  res.json({ 
    success: true, 
    stats: {
      totalUsers: 0,
      totalCourses: 0,
      totalRevenue: 0,
      activeSubscriptions: 0
    }
  });
});

router.get('/users', auth, adminOnly, (req, res) => {
  res.json({ success: true, users: [] });
});

router.get('/courses', auth, adminOnly, (req, res) => {
  res.json({ success: true, courses: [] });
});

module.exports = router;
