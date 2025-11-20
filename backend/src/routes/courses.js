const express = require('express');
const {
  getAllCourses,
  getCourseById,
  enrollCourse,
  createCourse,
  updateCourse,
  deleteCourse
} = require('../controllers/courseController');
const { auth, instructorOnly } = require('../middleware/auth');

const router = express.Router();

// Public routes
router.get('/', getAllCourses);
router.get('/:id', getCourseById);

// Protected routes
router.post('/:id/enroll', auth, enrollCourse);

// Instructor only routes
router.post('/', auth, instructorOnly, createCourse);
router.put('/:id', auth, instructorOnly, updateCourse);
router.delete('/:id', auth, instructorOnly, deleteCourse);

module.exports = router;
