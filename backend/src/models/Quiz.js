const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
  title: String,
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course'
  },
  lessonId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lesson'
  },
  questions: [{
    text: String,
    type: {
      type: String,
      enum: ['multiple-choice', 'true-false', 'short-answer']
    },
    options: [String],
    correctAnswer: String,
    explanation: String,
    points: {
      type: Number,
      default: 1
    }
  }],
  passingScore: {
    type: Number,
    default: 70
  },
  timeLimit: Number, // in minutes
  totalPoints: Number,
  isPublished: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Quiz', quizSchema);
