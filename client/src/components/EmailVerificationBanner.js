import React, { useState, useEffect } from 'react';
import { sendVerificationEmail, reloadUser, getCurrentUser } from '../firebase/auth';
import './EmailVerificationBanner.css';

const EmailVerificationBanner = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' or 'error'
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    checkVerificationStatus();
    
    // Check verification status every 5 seconds
    const interval = setInterval(() => {
      checkVerificationStatus();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const checkVerificationStatus = async () => {
    const user = getCurrentUser();
    if (user) {
      setUserEmail(user.email);
      // Reload user to get latest verification status
      await reloadUser();
      setShowBanner(!user.emailVerified);
    } else {
      setShowBanner(false);
    }
  };

  const handleResendEmail = async () => {
    setIsResending(true);
    setMessage('');
    
    const result = await sendVerificationEmail();
    
    if (result.success) {
      setMessage('✅ Verification email sent! Check your inbox.');
      setMessageType('success');
      setTimeout(() => setMessage(''), 5000);
    } else {
      setMessage(`❌ ${result.error}`);
      setMessageType('error');
      setTimeout(() => setMessage(''), 5000);
    }
    
    setIsResending(false);
  };

  const handleCheckVerification = async () => {
    const result = await reloadUser();
    
    if (result.emailVerified) {
      setMessage('🎉 Email verified successfully!');
      setMessageType('success');
      setShowBanner(false);
      setTimeout(() => {
        window.location.reload(); // Refresh to update UI
      }, 2000);
    } else {
      setMessage('⏳ Email not verified yet. Please check your inbox.');
      setMessageType('error');
      setTimeout(() => setMessage(''), 5000);
    }
  };

  if (!showBanner) return null;

  return (
    <div className="email-verification-banner">
      <div className="banner-content">
        <div className="banner-icon">📧</div>
        <div className="banner-text">
          <h4>Verify Your Email</h4>
          <p>
            Please verify <strong>{userEmail}</strong> to unlock full features.
            Check your inbox for a verification link.
          </p>
        </div>
        <div className="banner-actions">
          <button 
            className="btn-verify-check"
            onClick={handleCheckVerification}
          >
            I've Verified
          </button>
          <button 
            className="btn-verify-resend"
            onClick={handleResendEmail}
            disabled={isResending}
          >
            {isResending ? 'Sending...' : 'Resend Email'}
          </button>
        </div>
      </div>
      
      {message && (
        <div className={`verification-message ${messageType}`}>
          {message}
        </div>
      )}
    </div>
  );
};

export default EmailVerificationBanner;
