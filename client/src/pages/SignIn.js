import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInUser, resetPassword } from "../firebase/auth";
import "../styles/SignIn.css";

const SignIn = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmailSent, setResetEmailSent] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);
    setErrors({});
    
    try {
      // Real Firebase authentication
      const result = await signInUser(formData.email, formData.password);
      
      if (result.success) {
        // Store authentication state
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', result.user.email);
        localStorage.setItem('userDisplayName', result.user.displayName || '');
        
        // Redirect to home
        navigate('/');
        
        // Force page reload to update navbar state
        window.location.reload();
      } else {
        setErrors({ general: result.error });
      }
    } catch (error) {
      setErrors({ general: "An unexpected error occurred. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    
    if (!formData.email) {
      setErrors({ email: "Please enter your email address first." });
      return;
    }
    
    setIsLoading(true);
    setErrors({});
    
    try {
      const result = await resetPassword(formData.email);
      
      if (result.success) {
        setResetEmailSent(true);
        setShowForgotPassword(false);
      } else {
        setErrors({ general: result.error });
      }
    } catch (error) {
      setErrors({ general: "Failed to send reset email. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="signin-container">
      <div className="signin-background">
        <div className="signin-overlay"></div>
      </div>
      
      <div className="signin-content">
        <div className="signin-card">
          <div className="signin-header">
            <div className="signin-logo">🍏</div>
            <h1 className="signin-title">Welcome Back</h1>
            <p className="signin-subtitle">
              Sign in to access your AppleVerse account
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="signin-form">
            {errors.general && (
              <div className="error-message general-error">
                {errors.general}
              </div>
            )}
            
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`form-input ${errors.email ? 'error' : ''}`}
                placeholder="Enter your email"
                autoComplete="email"
              />
              {errors.email && (
                <span className="error-message">{errors.email}</span>
              )}
            </div>
            
            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className={`form-input ${errors.password ? 'error' : ''}`}
                placeholder="Enter your password"
                autoComplete="current-password"
              />
              {errors.password && (
                <span className="error-message">{errors.password}</span>
              )}
            </div>
            
            <div className="form-options">
              <label className="checkbox-container">
                <input type="checkbox" />
                <span className="checkmark"></span>
                Remember me
              </label>
              <button 
                type="button" 
                className="forgot-link"
                onClick={() => setShowForgotPassword(true)}
              >
                Forgot password?
              </button>
            </div>
            
            <button 
              type="submit" 
              className={`signin-button ${isLoading ? 'loading' : ''}`}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="loading-spinner"></span>
                  Signing In...
                </>
              ) : (
                'Sign In'
              )}
            </button>
            
            <div className="signin-divider">
              <span>or</span>
            </div>
            
          </form>
          
          {/* Forgot Password Modal */}
          {showForgotPassword && (
            <div className="forgot-password-modal">
              <div className="modal-content">
                <h3>Reset Password</h3>
                <p>Enter your email address and we'll send you a link to reset your password.</p>
                <form onSubmit={handleForgotPassword}>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="Enter your email"
                    className="form-input"
                    required
                  />
                  <div className="modal-buttons">
                    <button 
                      type="button" 
                      className="cancel-button"
                      onClick={() => setShowForgotPassword(false)}
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit" 
                      className="reset-button"
                      disabled={isLoading}
                    >
                      {isLoading ? 'Sending...' : 'Send Reset Email'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
          
          {/* Reset Email Sent Message */}
          {resetEmailSent && (
            <div className="reset-success">
              <div className="success-icon">✅</div>
              <h3>Reset Email Sent!</h3>
              <p>Check your email for a password reset link.</p>
              <button 
                className="close-button"
                onClick={() => setResetEmailSent(false)}
              >
                Close
              </button>
            </div>
          )}
          
          <div className="signin-footer">
            <p>
              Don't have an account?{" "}
              <Link to="/user-signup" className="signup-link">
                Create Account
              </Link>
            </p>
          </div>
        </div>
        
        <div className="signin-features">
          <h3>Why Join AppleVerse?</h3>
          <div className="features-list">
            <div className="feature-item">
              <span className="feature-icon">🔍</span>
              <span>Advanced search and filtering</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🤖</span>
              <span>AI-powered recommendations</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">👥</span>
              <span>Join the community</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📊</span>
              <span>Save your favorites</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
