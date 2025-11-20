const User = require('../models/User');
const Course = require('../models/Course');
const Payment = require('../models/Payment');
const Certificate = require('../models/Certificate');

// Get admin dashboard stats
exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalCourses = await Course.countDocuments();
    const totalRevenue = await Payment.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    const totalCertificates = await Certificate.countDocuments();
    
    // Get recent users
    const recentUsers = await User.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name email role createdAt');

    // Get top courses
    const topCourses = await Course.find()
      .sort({ enrollments: -1 })
      .limit(5)
      .select('title enrollments rating');

    // Get monthly revenue
    const monthlyRevenue = await Payment.aggregate([
      { $match: { status: 'completed' } },
      {
        $group: {
          _id: {
            year: { $year: '$completedAt' },
            month: { $month: '$completedAt' }
          },
          revenue: { $sum: '$amount' },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': -1, '_id.month': -1 } },
      { $limit: 12 }
    ]);

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalCourses,
        totalRevenue: totalRevenue[0]?.total || 0,
        totalCertificates,
        recentUsers,
        topCourses,
        monthlyRevenue
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching dashboard stats', error: error.message });
  }
};

// Get all users with filtering and pagination
exports.getAllUsers = async (req, res) => {
  try {
    const { role, searchQuery, page = 1, limit = 10, status } = req.query;

    let filter = {};
    if (role) filter.role = role;
    if (status === 'active') {
      filter.lastLogin = { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) };
    }

    if (searchQuery) {
      filter.$or = [
        { name: { $regex: searchQuery, $options: 'i' } },
        { email: { $regex: searchQuery, $options: 'i' } }
      ];
    }

    const users = await User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await User.countDocuments(filter);

    res.json({
      success: true,
      count: users.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      users
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users', error: error.message });
  }
};

// Get user details
exports.getUserDetails = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId)
      .select('-password')
      .populate('enrolledCourses', 'title')
      .populate('certificates', 'courseName certificateNumber');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user details', error: error.message });
  }
};

// Update user (admin)
exports.updateUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const { name, email, role, isActive } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (name) user.name = name;
    if (email) user.email = email;
    if (role) user.role = role;
    if (isActive !== undefined) user.isActive = isActive;

    await user.save();

    res.json({
      success: true,
      message: 'User updated successfully',
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isActive: user.isActive
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating user', error: error.message });
  }
};

// Deactivate/Ban user
exports.deactivateUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const { reason } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.isActive = false;
    user.deactivatedAt = new Date();
    user.deactivationReason = reason || 'Admin action';

    await user.save();

    res.json({
      success: true,
      message: 'User deactivated successfully'
    });
  } catch (error) {
    res.status(500).json({ message: 'Error deactivating user', error: error.message });
  }
};

// Get all courses with filtering
exports.getAllCourses = async (req, res) => {
  try {
    const { searchQuery, status, page = 1, limit = 10, sortBy = 'createdAt' } = req.query;

    let filter = {};
    if (status) filter.status = status;

    if (searchQuery) {
      filter.$or = [
        { title: { $regex: searchQuery, $options: 'i' } },
        { description: { $regex: searchQuery, $options: 'i' } }
      ];
    }

    const courses = await Course.find(filter)
      .populate('instructorId', 'name email')
      .sort({ [sortBy]: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Course.countDocuments(filter);

    res.json({
      success: true,
      count: courses.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      courses
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching courses', error: error.message });
  }
};

// Approve/Reject course
exports.approveCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { approved, feedback } = req.body;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    course.status = approved ? 'published' : 'rejected';
    if (feedback) course.adminFeedback = feedback;
    course.approvedAt = approved ? new Date() : null;

    await course.save();

    res.json({
      success: true,
      message: `Course ${approved ? 'approved' : 'rejected'} successfully`,
      course
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating course', error: error.message });
  }
};

// Approve instructor request
exports.approveInstructor = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.role !== 'tutor' && user.role !== 'doctor') {
      return res.status(400).json({ message: 'User is not an instructor applicant' });
    }

    user.instructorApprovedAt = new Date();
    user.instructorStatus = 'approved';
    await user.save();

    res.json({
      success: true,
      message: 'Instructor approved successfully',
      user: {
        _id: user._id,
        name: user.name,
        role: user.role,
        instructorStatus: user.instructorStatus
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error approving instructor', error: error.message });
  }
};

// Reject instructor request
exports.rejectInstructor = async (req, res) => {
  try {
    const { userId } = req.params;
    const { reason } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.instructorStatus = 'rejected';
    user.rejectionReason = reason || 'Application does not meet requirements';
    await user.save();

    res.json({
      success: true,
      message: 'Instructor application rejected',
      user: {
        _id: user._id,
        name: user.name,
        instructorStatus: user.instructorStatus
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error rejecting instructor', error: error.message });
  }
};

// Get pending instructors
exports.getPendingInstructors = async (req, res) => {
  try {
    const instructors = await User.find({
      $or: [{ role: 'tutor' }, { role: 'doctor' }],
      instructorStatus: { $in: [null, 'pending'] }
    })
    .select('name email specialization qualifications createdAt')
    .sort({ createdAt: 1 });

    res.json({
      success: true,
      count: instructors.length,
      instructors
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching pending instructors', error: error.message });
  }
};

// Get platform analytics
exports.getAnalytics = async (req, res) => {
  try {
    const { timeRange = 'month' } = req.query;

    let startDate = new Date();
    if (timeRange === 'week') startDate.setDate(startDate.getDate() - 7);
    else if (timeRange === 'month') startDate.setMonth(startDate.getMonth() - 1);
    else if (timeRange === 'year') startDate.setFullYear(startDate.getFullYear() - 1);

    // User growth
    const userGrowth = await User.aggregate([
      {
        $match: { createdAt: { $gte: startDate } }
      },
      {
        $group: {
          _id: {
            date: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.date': 1 } }
    ]);

    // Course enrollment growth
    const enrollmentGrowth = await Payment.aggregate([
      {
        $match: { 
          completedAt: { $gte: startDate },
          status: 'completed'
        }
      },
      {
        $group: {
          _id: {
            date: { $dateToString: { format: '%Y-%m-%d', date: '$completedAt' } }
          },
          count: { $sum: 1 },
          revenue: { $sum: '$amount' }
        }
      },
      { $sort: { '_id.date': 1 } }
    ]);

    // User distribution by role
    const roleDistribution = await User.aggregate([
      {
        $group: {
          _id: '$role',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      success: true,
      analytics: {
        userGrowth,
        enrollmentGrowth,
        roleDistribution,
        timeRange
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching analytics', error: error.message });
  }
};
