import { useState } from 'react';
import { createStripePayment, createRazorpayOrder } from '../utils/paymentService';
import authStore from '../store/authStore';

export default function PaymentModal({ course, isOpen, onClose, onSuccess }) {
  const [paymentMethod, setPaymentMethod] = useState('stripe');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);
  const { token, user } = authStore();

  const handlePayment = async () => {
    setProcessing(true);
    setError(null);

    try {
      if (paymentMethod === 'stripe') {
        const result = await createStripePayment(course._id, course.price, token);
        if (result.success) {
          onSuccess();
          onClose();
        } else {
          setError(result.error);
        }
      } else if (paymentMethod === 'razorpay') {
        await createRazorpayOrder(
          course._id,
          course.price,
          token,
          user?.email,
          user?.name
        );
        // Razorpay handles the response in the callback
        onClose();
      }
    } catch (err) {
      setError(err.message || 'Payment failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="glass rounded-3xl max-w-md w-full p-8">
        <h2 className="text-2xl font-bold text-medical-textPrimary mb-6">Complete Purchase</h2>

        {/* Course Info */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <h3 className="font-semibold text-gray-700 mb-2">{course.title}</h3>
          <p className="text-3xl font-bold text-medical-primary">${course.price}</p>
        </div>

        {/* Payment Method Selection */}
        <div className="space-y-3 mb-6">
          <label className={`flex items-center gap-3 p-4 border-2 rounded-2xl cursor-pointer transition-all ${
            paymentMethod === 'stripe' 
              ? 'border-medical-primary bg-medical-background' 
              : 'border-gray-200'
          }`}>
            <input
              type="radio"
              value="stripe"
              checked={paymentMethod === 'stripe'}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-4 h-4 accent-medical-primary"
            />
            <span className="flex-1 font-semibold text-gray-700">Stripe Card</span>
            <span className="text-xl">💳</span>
          </label>

          <label className={`flex items-center gap-3 p-4 border-2 rounded-2xl cursor-pointer transition-all ${
            paymentMethod === 'razorpay' 
              ? 'border-medical-primary bg-medical-background' 
              : 'border-gray-200'
          }`}>
            <input
              type="radio"
              value="razorpay"
              checked={paymentMethod === 'razorpay'}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-4 h-4 accent-medical-primary"
            />
            <span className="flex-1 font-semibold text-gray-700">Razorpay (UPI/Cards)</span>
            <span className="text-xl">🇮🇳</span>
          </label>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-6">
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        {/* Security Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-6">
          <p className="text-blue-700 text-sm">
            🔒 Your payment information is secure. We use industry-standard encryption.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            disabled={processing}
            className="flex-1 border-2 border-gray-300 text-gray-700 font-bold py-3 rounded-2xl hover:bg-gray-50 transition-all duration-300"
          >
            Cancel
          </button>
          <button
            onClick={handlePayment}
            disabled={processing}
            className="flex-1 gradient-medical text-white font-bold py-3 rounded-2xl hover:shadow-lg transition-all duration-300 disabled:opacity-50"
          >
            {processing ? 'Processing...' : `Pay $${course.price}`}
          </button>
        </div>

        <p className="text-center text-gray-600 text-xs mt-4">
          By proceeding, you agree to our Terms & Conditions
        </p>
      </div>
    </div>
  );
}
