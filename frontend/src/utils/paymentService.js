import axios from 'axios';

// Load Stripe
const loadStripe = async () => {
  const script = document.createElement('script');
  script.src = 'https://js.stripe.com/v3/';
  document.body.appendChild(script);
  return window.Stripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);
};

// Load Razorpay
export const loadRazorpay = () => {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(window.Razorpay);
    script.onerror = () => reject(new Error('Failed to load Razorpay'));
    document.body.appendChild(script);
  });
};

// Create Stripe payment
export const createStripePayment = async (courseId, amount, token) => {
  try {
    const response = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/payments/stripe`,
      { courseId, amount },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const stripe = await loadStripe();
    const { error } = await stripe.confirmCardPayment(response.data.clientSecret);

    if (error) {
      throw new Error(error.message);
    }

    // Confirm payment
    await confirmStripePayment(response.data.clientSecret, token);
    return { success: true, message: 'Payment successful!' };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Confirm Stripe payment
export const confirmStripePayment = async (paymentIntentId, token) => {
  try {
    await axios.post(
      `${import.meta.env.VITE_API_URL}/api/payments/confirm-stripe`,
      { paymentIntentId },
      { headers: { Authorization: `Bearer ${token}` } }
    );
  } catch (error) {
    throw error;
  }
};

// Create Razorpay order
export const createRazorpayOrder = async (courseId, amount, token, userEmail, userName) => {
  try {
    const response = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/payments/razorpay`,
      { courseId, amount },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const Razorpay = await loadRazorpay();
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: response.data.amount,
      currency: response.data.currency,
      name: 'MedLearn',
      description: 'Medical Course Enrollment',
      order_id: response.data.orderId,
      handler: async (paymentResponse) => {
        await confirmRazorpayPayment(
          response.data.orderId,
          paymentResponse.razorpay_payment_id,
          paymentResponse.razorpay_signature,
          token
        );
      },
      prefill: {
        name: userName,
        email: userEmail
      },
      theme: {
        color: '#0075A9'
      }
    };

    const razorpay = new Razorpay(options);
    razorpay.open();
  } catch (error) {
    throw error;
  }
};

// Confirm Razorpay payment
export const confirmRazorpayPayment = async (orderId, paymentId, signature, token) => {
  try {
    await axios.post(
      `${import.meta.env.VITE_API_URL}/api/payments/confirm-razorpay`,
      { orderId, paymentId: paymentId, signature },
      { headers: { Authorization: `Bearer ${token}` } }
    );
  } catch (error) {
    throw error;
  }
};

// Get payment history
export const getPaymentHistory = async (token) => {
  try {
    const response = await axios.get(
      `${import.meta.env.VITE_API_URL}/api/payments/history`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return response.data.payments;
  } catch (error) {
    throw error;
  }
};
