/**
 * Database Seeder - Sample Data for MedLearn Platform
 * Run with: node scripts/seed.js
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: '.env' });

const User = require('../src/models/User');
const Course = require('../src/models/Course');

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/medical-platform');
    console.log('✓ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Course.deleteMany({});
    console.log('✓ Cleared existing data');

    // Create sample users
    const hashedPassword = await bcrypt.hash('password123', 10);

    const users = await User.insertMany([
      {
        name: 'Dr. Rajesh Kumar',
        email: 'rajesh@medlearn.com',
        password: hashedPassword,
        role: 'doctor',
        qualifications: ['MBBS', 'MD'],
        specialization: 'General Medicine',
        profileImage: 'https://via.placeholder.com/150',
        isEmailVerified: true,
        phone: '9876543210'
      },
      {
        name: 'Prof. Priya Singh',
        email: 'priya@medlearn.com',
        password: hashedPassword,
        role: 'tutor',
        qualifications: ['MBBS', 'MCh'],
        specialization: 'Surgery',
        profileImage: 'https://via.placeholder.com/150',
        isEmailVerified: true,
        phone: '9876543211'
      },
      {
        name: 'Admin User',
        email: 'admin@medlearn.com',
        password: hashedPassword,
        role: 'admin',
        isEmailVerified: true,
        phone: '9876543212'
      },
      {
        name: 'Arun Patel',
        email: 'arun@student.com',
        password: hashedPassword,
        role: 'student',
        isEmailVerified: true,
        phone: '9876543213'
      }
    ]);
    console.log(`✓ Created ${users.length} users`);

    // Create sample courses
    const courses = await Course.insertMany([
      {
        title: 'Human Anatomy - The Complete Guide',
        description: 'Master human anatomy with interactive 3D models, detailed diagrams, and comprehensive lessons covering all major systems.',
        instructor: users[0]._id,
        category: 'Anatomy',
        level: 'Beginner',
        price: { amount: 999, currency: 'INR', discountPercentage: 20 },
        duration: { hours: 40, lessons: 20 },
        learningOutcomes: [
          'Understand skeletal system',
          'Learn muscular anatomy',
          'Master organ systems',
          'Identify anatomical landmarks'
        ],
        rating: { average: 4.8, count: 245 },
        enrollments: 2500,
        isPublished: true,
        isActive: true,
        hasCertificate: true,
        includes3D: true,
        hasQuiz: true,
        thumbnail: 'https://via.placeholder.com/300x200',
        tags: ['anatomy', 'beginner', '3d-models', 'interactive']
      },
      {
        title: 'Pharmacology Essentials',
        description: 'Complete guide to pharmacology including drug mechanisms, classifications, and clinical applications.',
        instructor: users[1]._id,
        category: 'Pharmacology',
        level: 'Intermediate',
        price: { amount: 1499, currency: 'INR', discountPercentage: 0 },
        duration: { hours: 50, lessons: 25 },
        learningOutcomes: [
          'Understand drug mechanisms',
          'Master drug classifications',
          'Learn side effects and interactions',
          'Apply clinical knowledge'
        ],
        rating: { average: 4.7, count: 189 },
        enrollments: 1800,
        isPublished: true,
        isActive: true,
        hasCertificate: true,
        includes3D: false,
        hasQuiz: true,
        thumbnail: 'https://via.placeholder.com/300x200',
        tags: ['pharmacology', 'intermediate', 'drugs']
      },
      {
        title: 'Surgical Techniques & Procedures',
        description: 'In-depth exploration of surgical techniques with video demonstrations and case studies.',
        instructor: users[1]._id,
        category: 'Surgery',
        level: 'Advanced',
        price: { amount: 1999, currency: 'INR', discountPercentage: 15 },
        duration: { hours: 60, lessons: 30 },
        learningOutcomes: [
          'Master surgical techniques',
          'Learn surgical safety',
          'Understand instruments',
          'Analyze case studies'
        ],
        rating: { average: 4.9, count: 156 },
        enrollments: 950,
        isPublished: true,
        isActive: true,
        hasCertificate: true,
        includes3D: true,
        hasQuiz: true,
        thumbnail: 'https://via.placeholder.com/300x200',
        tags: ['surgery', 'advanced', 'procedures']
      },
      {
        title: 'Pathology & Disease Mechanisms',
        description: 'Understand disease pathology, mechanisms, and clinical manifestations with real case examples.',
        instructor: users[0]._id,
        category: 'Pathology',
        level: 'Intermediate',
        price: { amount: 1299, currency: 'INR', discountPercentage: 10 },
        duration: { hours: 45, lessons: 22 },
        learningOutcomes: [
          'Learn disease mechanisms',
          'Understand pathological processes',
          'Analyze histopathology',
          'Apply to clinical practice'
        ],
        rating: { average: 4.6, count: 134 },
        enrollments: 1200,
        isPublished: true,
        isActive: true,
        hasCertificate: true,
        includes3D: true,
        hasQuiz: true,
        thumbnail: 'https://via.placeholder.com/300x200',
        tags: ['pathology', 'intermediate', 'diseases']
      }
    ]);
    console.log(`✓ Created ${courses.length} courses`);

    // Update users with enrolled courses
    users[3].enrolledCourses = [courses[0]._id, courses[1]._id];
    await users[3].save();
    console.log('✓ Updated user enrollments');

    console.log(`
╔═══════════════════════════════════════════╗
║   ✓ Database Seeding Complete             ║
╠═══════════════════════════════════════════╣
║ Users Created: ${users.length}                  ║
║ Courses Created: ${courses.length}                  ║
║                                           ║
║ Test Login Credentials:                  ║
║ - Email: rajesh@medlearn.com              ║
║ - Password: password123                  ║
║                                           ║
║ - Email: admin@medlearn.com               ║
║ - Password: password123                  ║
║                                           ║
║ - Email: arun@student.com                 ║
║ - Password: password123                  ║
╚═══════════════════════════════════════════╝
    `);

    await mongoose.connection.close();
  } catch (error) {
    console.error('✗ Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
