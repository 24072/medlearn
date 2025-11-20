const User = require('../models/User');
const Certificate = require('../models/Certificate');
const Course = require('../models/Course');

// Get user profile
exports.getUserProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId)
      .select('-password')
      .populate('enrolledCourses', 'title thumbnail rating')
      .populate('certificates', 'courseName certificateNumber')
      .lean();

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching profile', error: error.message });
  }
};

// Update user profile
exports.updateUserProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, bio, avatar, phone, location, specialization, qualifications } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Update fields
    if (name) user.name = name;
    if (bio) user.bio = bio;
    if (avatar) user.avatar = avatar;
    if (phone) user.phone = phone;
    if (location) user.location = location;
    
    // For instructors/doctors
    if (user.role === 'doctor' || user.role === 'tutor') {
      if (specialization) user.specialization = specialization;
      if (qualifications) user.qualifications = qualifications;
    }

    user.updatedAt = new Date();
    await user.save();

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        bio: user.bio,
        phone: user.phone,
        location: user.location,
        specialization: user.specialization,
        qualifications: user.qualifications
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating profile', error: error.message });
  }
};

// Get user certificates
exports.getUserCertificates = async (req, res) => {
  try {
    const userId = req.user.id;
    const page = req.query.page || 1;
    const limit = req.query.limit || 10;

    const certificates = await Certificate.find({ userId })
      .populate('courseId', 'title thumbnail')
      .sort({ issueDate: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Certificate.countDocuments({ userId });

    res.json({
      success: true,
      count: certificates.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      certificates
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching certificates', error: error.message });
  }
};

// Get single certificate
exports.getCertificate = async (req, res) => {
  try {
    const { certificateId } = req.params;
    const userId = req.user.id;

    const certificate = await Certificate.findById(certificateId)
      .populate('courseId', 'title')
      .populate('userId', 'name email');

    if (!certificate) {
      return res.status(404).json({ message: 'Certificate not found' });
    }

    // Allow user to view their own certificate or admin
    if (certificate.userId.toString() !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to view this certificate' });
    }

    res.json({
      success: true,
      certificate
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching certificate', error: error.message });
  }
};

// Download certificate
exports.downloadCertificate = async (req, res) => {
  try {
    const { certificateId } = req.params;
    const userId = req.user.id;

    const certificate = await Certificate.findById(certificateId);
    if (!certificate) {
      return res.status(404).json({ message: 'Certificate not found' });
    }

    if (certificate.userId.toString() !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to download this certificate' });
    }

    // In a real implementation, generate PDF and send
    // For now, return certificate data
    res.json({
      success: true,
      message: 'Certificate ready for download',
      certificate: {
        ...certificate.toObject(),
        downloadUrl: `/api/certificates/${certificateId}/download`
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error downloading certificate', error: error.message });
  }
};

// Update password
exports.updatePassword = async (req, res) => {
  try {
    const userId = req.user.id;
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Current and new password are required' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const bcrypt = require('bcryptjs');
    const isPasswordValid = await bcrypt.compare(currentPassword, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: 'Current password is incorrect' });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    user.updatedAt = new Date();
    await user.save();

    res.json({
      success: true,
      message: 'Password updated successfully'
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating password', error: error.message });
  }
};

// Get user enrollment progress
exports.getEnrollmentProgress = async (req, res) => {
  try {
    const userId = req.user.id;
    const { courseId } = req.query;

    const user = await User.findById(userId).populate('enrolledCourses');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    let courses = user.enrolledCourses;
    if (courseId) {
      courses = courses.filter(c => c._id.toString() === courseId);
      if (courses.length === 0) {
        return res.status(404).json({ message: 'Course not found' });
      }
    }

    // Calculate progress for each course
    const progress = courses.map(course => {
      const completedLessons = course.lessons?.length || 0;
      const totalLessons = course.lessons?.length || 1;
      const progressPercent = Math.round((completedLessons / totalLessons) * 100);

      return {
        courseId: course._id,
        courseName: course.title,
        totalLessons,
        completedLessons,
        progressPercent,
        certificateEarned: user.certificates?.some(cert => 
          cert.courseId?.toString() === course._id.toString()
        ) || false
      };
    });

    res.json({
      success: true,
      count: progress.length,
      progress
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching progress', error: error.message });
  }
};

// Get user dashboard stats
exports.getDashboardStats = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId).populate('enrolledCourses');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const stats = {
      totalEnrolledCourses: user.enrolledCourses?.length || 0,
      totalCertificates: user.certificates?.length || 0,
      totalQuizzesTaken: user.quizResults?.length || 0,
      averageQuizScore: user.quizResults && user.quizResults.length > 0 
        ? (user.quizResults.reduce((sum, q) => sum + q.score, 0) / user.quizResults.length).toFixed(2)
        : 0,
      accountCreatedAt: user.createdAt,
      lastLoginAt: user.lastLogin,
      totalLearningHours: calculateLearningHours(user)
    };

    res.json({
      success: true,
      stats
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stats', error: error.message });
  }
};

// Helper function to calculate learning hours
function calculateLearningHours(user) {
  // This would be calculated based on actual learning time tracked
  // For now, returning a placeholder
  return user.enrolledCourses?.length * 10 || 0;
}

// Add user to instructor/doctor listing
exports.becomeInstructor = async (req, res) => {
  try {
    const userId = req.user.id;
    const { specialization, qualifications, bio } = req.body;

    if (!specialization || !qualifications) {
      return res.status(400).json({ message: 'Specialization and qualifications are required' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Update user to become instructor
    user.role = 'tutor';
    user.specialization = specialization;
    user.qualifications = qualifications;
    if (bio) user.bio = bio;
    user.instructorApprovedAt = null; // Requires admin approval
    user.updatedAt = new Date();

    await user.save();

    res.json({
      success: true,
      message: 'Instructor request submitted for approval',
      user: {
        _id: user._id,
        role: user.role,
        specialization: user.specialization
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error becoming instructor', error: error.message });
  }
};
