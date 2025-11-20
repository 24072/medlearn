const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const razorpay = require('razorpay');
const Payment = require('../models/Payment');
const Course = require('../models/Course');
const User = require('../models/User');
const Certificate = require('../models/Certificate');

const rzp = new razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Create Stripe payment intent
exports.createStripePayment = async (req, res) => {
  try {
    const { courseId, amount } = req.body;
    const userId = req.user.id;

    // Verify course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    // Create Stripe payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Amount in cents
      currency: 'usd',
      metadata: {
        userId,
        courseId,
        type: 'course_purchase'
      }
    });

    // Save payment record
    const payment = new Payment({
      userId,
      courseId,
      amount,
      currency: 'usd',
      gateway: 'stripe',
      stripePaymentIntentId: paymentIntent.id,
      status: 'pending',
      createdAt: new Date()
    });

    await payment.save();

    res.status(201).json({
      success: true,
      clientSecret: paymentIntent.client_secret,
      paymentId: payment._id
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating payment', error: error.message });
  }
};

// Create Razorpay order
exports.createRazorpayOrder = async (req, res) => {
  try {
    const { courseId, amount } = req.body;
    const userId = req.user.id;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    // Create Razorpay order
    const order = await rzp.orders.create({
      amount: Math.round(amount * 100), // Amount in paise
      currency: 'INR',
      receipt: `receipt_${userId}_${Date.now()}`,
      notes: {
        userId,
        courseId,
        courseName: course.title
      }
    });

    // Save payment record
    const payment = new Payment({
      userId,
      courseId,
      amount,
      currency: 'INR',
      gateway: 'razorpay',
      razorpayOrderId: order.id,
      status: 'pending',
      createdAt: new Date()
    });

    await payment.save();

    res.status(201).json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      paymentId: payment._id
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating Razorpay order', error: error.message });
  }
};

// Confirm Stripe payment (webhook)
exports.confirmStripePayment = async (req, res) => {
  try {
    const { paymentIntentId } = req.body;

    // Get payment intent from Stripe
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

    if (paymentIntent.status !== 'succeeded') {
      return res.status(400).json({ message: 'Payment not completed' });
    }

    // Update payment record
    const payment = await Payment.findOne({ stripePaymentIntentId: paymentIntentId });
    if (!payment) {
      return res.status(404).json({ message: 'Payment record not found' });
    }

    payment.status = 'completed';
    payment.transactionId = paymentIntent.id;
    payment.completedAt = new Date();
    await payment.save();

    // Enroll user in course
    const user = await User.findById(payment.userId);
    const course = await Course.findById(payment.courseId);

    if (!user.enrolledCourses.includes(payment.courseId)) {
      user.enrolledCourses.push(payment.courseId);
      await user.save();

      course.enrollments += 1;
      await course.save();
    }

    res.json({
      success: true,
      message: 'Payment confirmed and enrollment completed',
      paymentId: payment._id
    });
  } catch (error) {
    res.status(500).json({ message: 'Error confirming payment', error: error.message });
  }
};

// Confirm Razorpay payment
exports.confirmRazorpayPayment = async (req, res) => {
  try {
    const { orderId, paymentId: razorpayPaymentId, signature } = req.body;
    const crypto = require('crypto');

    // Verify signature
    const body = orderId + '|' + razorpayPaymentId;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest('hex');

    if (expectedSignature !== signature) {
      return res.status(400).json({ message: 'Invalid payment signature' });
    }

    // Update payment record
    const payment = await Payment.findOne({ razorpayOrderId: orderId });
    if (!payment) {
      return res.status(404).json({ message: 'Payment record not found' });
    }

    payment.status = 'completed';
    payment.transactionId = razorpayPaymentId;
    payment.completedAt = new Date();
    await payment.save();

    // Enroll user in course
    const user = await User.findById(payment.userId);
    const course = await Course.findById(payment.courseId);

    if (!user.enrolledCourses.includes(payment.courseId)) {
      user.enrolledCourses.push(payment.courseId);
      await user.save();

      course.enrollments += 1;
      await course.save();
    }

    res.json({
      success: true,
      message: 'Payment verified and enrollment completed',
      paymentId: payment._id
    });
  } catch (error) {
    res.status(500).json({ message: 'Error verifying payment', error: error.message });
  }
};

// Get payment history for user
exports.getPaymentHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const page = req.query.page || 1;
    const limit = req.query.limit || 10;

    const payments = await Payment.find({ userId })
      .populate('courseId', 'title')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Payment.countDocuments({ userId });

    res.json({
      success: true,
      count: payments.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      payments
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching payment history', error: error.message });
  }
};

// Refund payment
exports.refundPayment = async (req, res) => {
  try {
    const { paymentId } = req.params;
    const userId = req.user.id;

    const payment = await Payment.findById(paymentId);
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    if (payment.userId.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized to refund this payment' });
    }

    if (payment.status !== 'completed') {
      return res.status(400).json({ message: 'Cannot refund incomplete payment' });
    }

    // Process refund based on gateway
    if (payment.gateway === 'stripe') {
      await stripe.refunds.create({
        payment_intent: payment.stripePaymentIntentId
      });
    } else if (payment.gateway === 'razorpay') {
      await rzp.payments.refund(payment.transactionId, {
        amount: Math.round(payment.amount * 100)
      });
    }

    payment.status = 'refunded';
    payment.refundedAt = new Date();
    await payment.save();

    // Remove course enrollment
    const user = await User.findById(userId);
    user.enrolledCourses = user.enrolledCourses.filter(
      id => id.toString() !== payment.courseId.toString()
    );
    await user.save();

    const course = await Course.findById(payment.courseId);
    course.enrollments = Math.max(0, course.enrollments - 1);
    await course.save();

    res.json({
      success: true,
      message: 'Payment refunded successfully',
      paymentId: payment._id
    });
  } catch (error) {
    res.status(500).json({ message: 'Error refunding payment', error: error.message });
  }
};

// Get platform earnings (admin only)
exports.getPlatformEarnings = async (req, res) => {
  try {
    const startDate = req.query.startDate ? new Date(req.query.startDate) : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const endDate = req.query.endDate ? new Date(req.query.endDate) : new Date();

    const payments = await Payment.aggregate([
      {
        $match: {
          status: 'completed',
          completedAt: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: '$gateway',
          totalAmount: { $sum: '$amount' },
          count: { $sum: 1 },
          avgAmount: { $avg: '$amount' }
        }
      }
    ]);

    const totalEarnings = payments.reduce((sum, p) => sum + p.totalAmount, 0);

    res.json({
      success: true,
      startDate,
      endDate,
      totalEarnings,
      byGateway: payments
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching earnings', error: error.message });
  }
};
