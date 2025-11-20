const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  instructor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  category: {
    type: String,
    enum: ['Anatomy', 'Physiology', 'Pharmacology', 'Surgery', 'Pathology', 'Biochemistry', 'Microbiology', 'General'],
    default: 'General'
  },
  level: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    default: 'Beginner'
  },
  thumbnail: {
    type: String,
    default: null
  },
  coverImage: {
    type: String,
    default: null
  },
  price: {
    amount: {
      type: Number,
      default: 0
    },
    currency: {
      type: String,
      default: 'INR'
    },
    discountPercentage: {
      type: Number,
      default: 0,
      max: 100
    }
  },
  duration: {
    hours: {
      type: Number,
      default: 0
    },
    lessons: {
      type: Number,
      default: 0
    }
  },
  lessons: {
    type: [mongoose.Schema.Types.ObjectId],
    ref: 'Lesson',
    default: []
  },
  rating: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    count: {
      type: Number,
      default: 0
    }
  },
  reviews: [{
    userId: mongoose.Schema.Types.ObjectId,
    rating: Number,
    comment: String,
    createdAt: Date
  }],
  enrollments: {
    type: Number,
    default: 0
  },
  enrolledStudents: {
    type: [mongoose.Schema.Types.ObjectId],
    ref: 'User',
    default: []
  },
  learningOutcomes: {
    type: [String],
    default: []
  },
  prerequisites: {
    type: [String],
    default: []
  },
  tags: {
    type: [String],
    default: []
  },
  resources: {
    materials: [{
      title: String,
      type: String,
      url: String
    }],
    references: {
      type: [String],
      default: []
    }
  },
  includes3D: {
    type: Boolean,
    default: false
  },
  hasQuiz: {
    type: Boolean,
    default: false
  },
  hasCertificate: {
    type: Boolean,
    default: true
  },
  isPublished: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Course', courseSchema);
