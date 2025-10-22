import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signUpUser } from "../firebase/auth";
import "../styles/SignIn.css"; // Reuse SignIn styles

const UserSignup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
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
      const result = await signUpUser(formData.email, formData.password, formData.name);
      
      if (result.success) {
        setShowSuccess(true);
        // Redirect after 3 seconds
        setTimeout(() => {
          navigate('/signin');
        }, 3000);
      } else {
        setErrors({ general: result.error });
      }
    } catch (error) {
      setErrors({ general: "An unexpected error occurred. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  if (showSuccess) {
    return (
      <div className="signin-container">
        <div className="signin-background">
          <div className="signin-overlay"></div>
        </div>
        
        <div className="signin-card" style={{ maxWidth: '500px', textAlign: 'center' }}>
          <div className="success-animation" style={{ fontSize: '4rem', marginBottom: '1rem' }}>
            ✅
          </div>
          <h2 style={{ marginBottom: '1rem' }}>Account Created Successfully!</h2>
          <div style={{ 
            background: 'linear-gradient(135deg, #2ed573, #7bed9f)', 
            padding: '1.5rem', 
            borderRadius: '12px',
            color: 'white',
            marginBottom: '1.5rem'
          }}>
            <p style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.5rem' }}>
              📧 Verification Email Sent!
            </p>
            <p style={{ fontSize: '0.9rem', opacity: '0.95' }}>
              We've sent a verification email to <strong>{formData.email}</strong>
            </p>
          </div>
          <p style={{ color: '#6c757d', marginBottom: '1rem', lineHeight: '1.6' }}>
            Please check your inbox and click the verification link to activate your account.
            <br />
            <small>Don't forget to check your spam folder!</small>
          </p>
          <p style={{ fontSize: '0.9rem', color: '#6c757d' }}>
            Redirecting to sign in page...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="signin-container">
      <div className="signin-background">
        <div className="signin-overlay"></div>
      </div>
      
      <div className="signin-card">
        <div className="signin-header">
          <h1>🍏 Create Account</h1>
          <p className="signin-subtitle">Join the AppleVerse community</p>
        </div>
        
        <form onSubmit={handleSubmit}>
          {errors.general && (
            <div className="error-banner">
              <span className="error-icon">⚠️</span>
              {errors.general}
            </div>
          )}
          
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className={`form-input ${errors.name ? 'error' : ''}`}
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleInputChange}
            />
            {errors.name && (
              <span className="error-message">{errors.name}</span>
            )}
          </div>
          
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleInputChange}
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
              className={`form-input ${errors.password ? 'error' : ''}`}
              placeholder="Create a password (min. 6 characters)"
              value={formData.password}
              onChange={handleInputChange}
            />
            {errors.password && (
              <span className="error-message">{errors.password}</span>
            )}
          </div>
          
          <div className="form-group">
            <label htmlFor="confirmPassword" className="form-label">
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleInputChange}
            />
            {errors.confirmPassword && (
              <span className="error-message">{errors.confirmPassword}</span>
            )}
          </div>
          
          <button 
            type="submit" 
            className={`signin-button ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="loading-spinner"></span>
                Creating Account...
              </>
            ) : (
              'Create Account'
            )}
          </button>
          
          <div className="signin-divider">
            <span>or</span>
          </div>
          
          <div className="signin-footer">
            <p>
              Already have an account?{" "}
              <Link to="/signin" className="signup-link">
                Sign In
              </Link>
            </p>
          </div>
        </form>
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
            <span className="feature-icon">💾</span>
            <span>Save your favorite varieties</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">👥</span>
            <span>Join the community</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserSignup;
