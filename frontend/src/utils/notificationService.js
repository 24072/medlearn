import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

// Email notification via SendGrid
export const sendEmailNotification = async (toEmail, templateId, data) => {
  try {
    await axios.post(`${API_URL}/api/notifications/email`, {
      toEmail,
      templateId,
      data
    });
    return { success: true };
  } catch (error) {
    console.error('Failed to send email:', error);
    return { success: false, error: error.message };
  }
};

// SMS notification via Twilio
export const sendSMSNotification = async (phoneNumber, message) => {
  try {
    await axios.post(`${API_URL}/api/notifications/sms`, {
      phoneNumber,
      message
    });
    return { success: true };
  } catch (error) {
    console.error('Failed to send SMS:', error);
    return { success: false, error: error.message };
  }
};

// Push notification via Firebase
export const sendPushNotification = async (userId, title, body, data = {}) => {
  try {
    await axios.post(`${API_URL}/api/notifications/push`, {
      userId,
      title,
      body,
      data
    });
    return { success: true };
  } catch (error) {
    console.error('Failed to send push notification:', error);
    return { success: false, error: error.message };
  }
};

// Get user notifications
export const getUserNotifications = async (token) => {
  try {
    const response = await axios.get(
      `${API_URL}/api/notifications`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return response.data.notifications || [];
  } catch (error) {
    console.error('Failed to fetch notifications:', error);
    return [];
  }
};

// Mark notification as read
export const markNotificationAsRead = async (notificationId, token) => {
  try {
    await axios.put(
      `${API_URL}/api/notifications/${notificationId}/read`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return { success: true };
  } catch (error) {
    console.error('Failed to mark notification as read:', error);
    return { success: false };
  }
};

// Notify on course enrollment
export const notifyEnrollment = async (userId, courseName, courseId, token) => {
  try {
    await sendEmailNotification(userId, 'COURSE_ENROLLMENT', {
      courseName,
      courseUrl: `/courses/${courseId}`
    });

    await sendPushNotification(
      userId,
      'Welcome to ' + courseName,
      'You have successfully enrolled. Start learning now!',
      { courseId }
    );

    return { success: true };
  } catch (error) {
    console.error('Failed to send enrollment notification:', error);
  }
};

// Notify on quiz submission
export const notifyQuizSubmission = async (userId, quizName, score, passed, token) => {
  try {
    const message = passed 
      ? `Congratulations! You passed the ${quizName} quiz with ${score}%` 
      : `You scored ${score}% on ${quizName}. Try again to improve!`;

    await sendPushNotification(
      userId,
      'Quiz Results',
      message,
      { passed, score }
    );

    return { success: true };
  } catch (error) {
    console.error('Failed to send quiz notification:', error);
  }
};

// Notify on certificate earned
export const notifyCertificateEarned = async (userId, courseName, certificateId, token) => {
  try {
    await sendPushNotification(
      userId,
      'Certificate Earned! 🏆',
      `You earned a certificate for completing ${courseName}`,
      { certificateId, courseName }
    );

    return { success: true };
  } catch (error) {
    console.error('Failed to send certificate notification:', error);
  }
};

// Setup Firebase Cloud Messaging
export const initializeFCM = async () => {
  try {
    // This would require Firebase SDK initialization
    if ('serviceWorker' in navigator) {
      const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js');
      console.log('Service Worker registered for notifications');
    }
    return { success: true };
  } catch (error) {
    console.error('Failed to initialize FCM:', error);
    return { success: false };
  }
};

// Request push notification permission
export const requestNotificationPermission = async () => {
  try {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  } catch (error) {
    console.error('Failed to request notification permission:', error);
    return false;
  }
};
