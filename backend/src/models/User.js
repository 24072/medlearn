const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
    select: false
  },
  phone: {
    type: String,
    match: /^(\+\d{1,3})?\d{10}$/
  },
  profileImage: {
    type: String,
    default: null
  },
  bio: {
    type: String,
    default: ''
  },
  role: {
    type: String,
    enum: ['student', 'doctor', 'tutor', 'admin'],
    default: 'student'
  },
  qualifications: {
    type: [String],
    default: []
  },
  specialization: {
    type: String,
    default: ''
  },
  enrolledCourses: {
    type: [mongoose.Schema.Types.ObjectId],
    ref: 'Course',
    default: []
  },
  completedCourses: {
    type: [mongoose.Schema.Types.ObjectId],
    ref: 'Course',
    default: []
  },
  badges: {
    type: [String],
    default: []
  },
  points: {
    type: Number,
    default: 0
  },
  wallet: {
    balance: {
      type: Number,
      default: 0
    },
    transactions: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Transaction'
    }]
  },
  subscription: {
    plan: {
      type: String,
      enum: ['free', 'premium', 'premium_plus'],
      default: 'free'
    },
    expiryDate: Date,
    isActive: Boolean
  },
  preferences: {
    notifications: {
      email: { type: Boolean, default: true },
      push: { type: Boolean, default: true },
      sms: { type: Boolean, default: false }
    },
    theme: { type: String, enum: ['light', 'dark'], default: 'light' },
    language: { type: String, default: 'en' }
  },
  isEmailVerified: {
    type: Boolean,
    default: false
  },
  isPhoneVerified: {
    type: Boolean,
    default: false
  },
  lastLogin: Date,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', userSchema);
