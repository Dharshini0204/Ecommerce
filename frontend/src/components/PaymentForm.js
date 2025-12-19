import React, { useState } from 'react';
import { FaMobile, FaLock, FaGift } from 'react-icons/fa';
import { toast } from 'react-toastify';

const PaymentForm = ({ onPaymentSuccess, total, onCancel }) => {
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [processing, setProcessing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (paymentMethod === 'upi' && !upiId.trim()) {
      toast.error('Please enter UPI ID');
      return;
    }
    
    setProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setProcessing(false);
      toast.success('Payment successful!');
      onPaymentSuccess();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <FaMobile className="text-theme-secondary text-xl" />
              <h2 className="text-2xl font-bold text-gray-800">Secure Payment</h2>
            </div>
            <button
              onClick={onCancel}
              className="text-gray-500 hover:text-gray-700 text-xl"
            >
              ×
            </button>
          </div>

          <div className="mb-6 p-4 bg-theme-light rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold">Total Amount:</span>
              <span className="text-2xl font-bold text-theme-secondary">₹{total.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Payment Methods */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Choose Payment Method</h3>
              <div className="space-y-3">
                <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="upi"
                    checked={paymentMethod === 'upi'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3"
                  />
                  <FaMobile className="text-theme-secondary mr-2" />
                  <span className="font-medium">UPI / GPay</span>
                </label>
                
                <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cashback"
                    checked={paymentMethod === 'cashback'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3"
                  />
                  <FaGift className="text-theme-secondary mr-2" />
                  <span className="font-medium">Cashback Wallet</span>
                </label>
              </div>
            </div>

            {/* UPI ID Input */}
            {paymentMethod === 'upi' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  UPI ID *
                </label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="yourname@paytm / yourname@gpay"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-theme-secondary focus:border-theme-secondary"
                  required
                />
              </div>
            )}

            {/* Cashback Info */}
            {paymentMethod === 'cashback' && (
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <FaGift className="text-green-600" />
                  <span className="font-semibold text-green-800">Available Cashback: ₹2,500</span>
                </div>
                <p className="text-sm text-green-700">
                  You can use your cashback wallet to pay for this order.
                </p>
              </div>
            )}

            {/* Security Notice */}
            <div className="flex items-center space-x-2 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
              <FaLock className="text-theme-secondary" />
              <span>Your payment information is encrypted and secure</span>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={processing}
                className="flex-1 bg-theme-secondary hover:bg-theme-primary text-white font-semibold py-3 px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {processing ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Processing...</span>
                  </div>
                ) : (
                  `Pay ₹${total.toLocaleString('en-IN')}`
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PaymentForm;