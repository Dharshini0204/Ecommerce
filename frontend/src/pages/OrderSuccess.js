import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaGift, FaCheck } from 'react-icons/fa';

const OrderSuccess = () => {
  const navigate = useNavigate();
  const [showGift, setShowGift] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    // Show gift animation first
    setTimeout(() => setShowGift(true), 500);
    // Show success message after gift opens
    setTimeout(() => setShowSuccess(true), 2000);
    // Auto redirect after 5 seconds
    setTimeout(() => navigate('/'), 5000);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-theme-primary via-theme-secondary to-theme-tertiary flex items-center justify-center relative overflow-hidden">
      {/* Animated Background Lights */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${1 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Floating Sparkles */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute text-yellow-300 animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              fontSize: `${0.5 + Math.random() * 1}rem`
            }}
          >
            ✨
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="text-center z-10 px-4">
        {/* Gift Box Animation */}
        <div className="mb-8 relative">
          <div className={`transform transition-all duration-1000 ${showGift ? 'scale-110 rotate-12' : 'scale-100'}`}>
            <FaGift 
              className={`text-8xl mx-auto transition-colors duration-1000 ${
                showGift ? 'text-yellow-300' : 'text-white'
              }`} 
            />
          </div>
          
          {/* Gift Opening Effect */}
          {showGift && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="animate-ping absolute h-20 w-20 rounded-full bg-yellow-300 opacity-75"></div>
              <div className="animate-ping absolute h-16 w-16 rounded-full bg-white opacity-50" style={{animationDelay: '0.5s'}}></div>
            </div>
          )}
        </div>

        {/* Success Message */}
        <div className={`transform transition-all duration-1000 ${showSuccess ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-white border-opacity-30">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-green-500 rounded-full p-3 animate-bounce">
                <FaCheck className="text-white text-2xl" />
              </div>
            </div>
            
            <h1 className="text-4xl font-bold text-white mb-4 animate-pulse">
              🎉 Payment Successful! 🎉
            </h1>
            
            <h2 className="text-2xl font-semibold text-white mb-6">
              Order Placed Successfully
            </h2>
            
            <div className="space-y-3 text-white text-lg">
              <p className="flex items-center justify-center space-x-2">
                <span>📦</span>
                <span>Your order is being processed</span>
              </p>
              <p className="flex items-center justify-center space-x-2">
                <span>🚚</span>
                <span>Expected delivery in 3-5 days</span>
              </p>
              <p className="flex items-center justify-center space-x-2">
                <span>📧</span>
                <span>Confirmation email sent</span>
              </p>
            </div>
            
            <div className="mt-8 space-y-4">
              <button
                onClick={() => navigate('/')}
                className="bg-white text-theme-primary px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg"
              >
                Continue Shopping
              </button>
              
              <p className="text-white text-sm opacity-75">
                Redirecting to home in a few seconds...
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Confetti Effect */}
      {showSuccess && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-10px',
                backgroundColor: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'][Math.floor(Math.random() * 5)],
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderSuccess;