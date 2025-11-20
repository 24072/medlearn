const Notification = require('../models/Notification');
const User = require('../models/User');
const sgMail = require('@sendgrid/mail');
const twilio = require('twilio');
const admin = require('firebase-admin');

// Initialize external services
sgMail.setApiKey(process.env.SENDGRID_API_KEY);
const twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

// Send email notification
exports.sendEmailNotification = async (req, res) => {
  try {
    const { toEmail, templateId, data } = req.body;

    const msg = {
      to: toEmail,
      from: process.env.SENDGRID_FROM_EMAIL || 'noreply@medlearn.com',
      templateId: process.env[`SENDGRID_TEMPLATE_${templateId}`],
      dynamicTemplateData: data
    };

    await sgMail.send(msg);

    res.json({
      success: true,
      message: 'Email sent successfully'
    });
  } catch (error) {
    res.status(500).json({ message: 'Error sending email', error: error.message });
  }
};

// Send SMS notification
exports.sendSMSNotification = async (req, res) => {
  try {
    const { phoneNumber, message } = req.body;

    await twilioClient.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: phoneNumber
    });

    res.json({
      success: true,
      message: 'SMS sent successfully'
    });
  } catch (error) {
    res.status(500).json({ message: 'Error sending SMS', error: error.message });
  }
};

// Send push notification via Firebase
exports.sendPushNotification = async (req, res) => {
  try {
    const { userId, title, body, data } = req.body;

    const user = await User.findById(userId);
    if (!user || !user.fcmToken) {
      return res.status(400).json({ message: 'User FCM token not found' });
    }

    const message = {
      notification: {
        title,
        body
      },
      data: data || {},
      token: user.fcmToken
    };

    await admin.messaging().send(message);

    res.json({
      success: true,
      message: 'Push notification sent'
    });
  } catch (error) {
    res.status(500).json({ message: 'Error sending notification', error: error.message });
  }
};

// Get user notifications
exports.getUserNotifications = async (req, res) => {
  try {
    const userId = req.user.id;
    const page = req.query.page || 1;
    const limit = req.query.limit || 10;

    const notifications = await Notification.find({ userId })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Notification.countDocuments({ userId });

    res.json({
      success: true,
      count: notifications.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      notifications
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching notifications', error: error.message });
  }
};

// Mark notification as read
exports.markNotificationAsRead = async (req, res) => {
  try {
    const { notificationId } = req.params;
    const userId = req.user.id;

    const notification = await Notification.findById(notificationId);
    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' });
    }

    if (notification.userId.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    notification.read = true;
    notification.readAt = new Date();
    await notification.save();

    res.json({
      success: true,
      message: 'Notification marked as read'
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating notification', error: error.message });
  }
};

// Mark all notifications as read
exports.markAllNotificationsAsRead = async (req, res) => {
  try {
    const userId = req.user.id;

    await Notification.updateMany(
      { userId, read: false },
      { read: true, readAt: new Date() }
    );

    res.json({
      success: true,
      message: 'All notifications marked as read'
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating notifications', error: error.message });
  }
};

// Delete notification
exports.deleteNotification = async (req, res) => {
  try {
    const { notificationId } = req.params;
    const userId = req.user.id;

    const notification = await Notification.findById(notificationId);
    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' });
    }

    if (notification.userId.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Notification.findByIdAndDelete(notificationId);

    res.json({
      success: true,
      message: 'Notification deleted'
    });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting notification', error: error.message });
  }
};

// Update FCM token
exports.updateFCMToken = async (req, res) => {
  try {
    const userId = req.user.id;
    const { fcmToken } = req.body;

    const user = await User.findByIdAndUpdate(
      userId,
      { fcmToken },
      { new: true }
    );

    res.json({
      success: true,
      message: 'FCM token updated',
      user
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating FCM token', error: error.message });
  }
};

// Create notification (internal use)
exports.createNotification = async (userId, title, body, data = {}) => {
  try {
    const notification = new Notification({
      userId,
      title,
      body,
      data,
      read: false,
      createdAt: new Date()
    });

    await notification.save();
    return notification;
  } catch (error) {
    console.error('Error creating notification:', error);
  }
};
