import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { sendVerificationEmail, resetPassword } from '../firebase/auth';
import ProfilePictureUpload from '../components/ProfilePictureUpload';
import '../styles/UserSettings.css';

const UserSettings = () => {
  const { user, profileData, updateProfile, updatePreferences, isLoggedIn } = useUser();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('account');
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [loading, setLoading] = useState(false);

  // Form states
  const [accountForm, setAccountForm] = useState({
    displayName: '',
    bio: '',
    location: '',
    interests: ''
  });

  const [securityLoading, setSecurityLoading] = useState(false);

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/signin');
    }
  }, [isLoggedIn, navigate]);

  useEffect(() => {
    if (user) {
      setAccountForm({
        displayName: user.displayName || '',
        bio: profileData.bio || '',
        location: profileData.location || '',
        interests: profileData.interests ? profileData.interests.join(', ') : ''
      });
    }
  }, [user, profileData]);

  if (!isLoggedIn || !user) {
    return null; // Will redirect to signin
  }

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type }), 3000);
  };

  const handleAccountSave = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const interests = accountForm.interests
        .split(',')
        .map(item => item.trim())
        .filter(item => item.length > 0);

      const success = updateProfile({
        bio: accountForm.bio,
        location: accountForm.location,
        interests: interests
      });

      if (success) {
        showToast('Profile updated successfully!');
      } else {
        showToast('Failed to update profile.', 'error');
      }
    } catch (error) {
      showToast('An error occurred while updating your profile.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAccountCancel = () => {
    setAccountForm({
      displayName: user.displayName || '',
      bio: profileData.bio || '',
      location: profileData.location || '',
      interests: profileData.interests ? profileData.interests.join(', ') : ''
    });
  };

  const handlePreferenceChange = (key, value) => {
    updatePreferences({ [key]: value });
    showToast('Preference updated!');
  };

  const handleResendVerification = async () => {
    setSecurityLoading(true);
    try {
      const result = await sendVerificationEmail();
      if (result.success) {
        showToast('Verification email sent!');
      } else {
        showToast(result.error, 'error');
      }
    } catch (error) {
      showToast('Failed to send verification email.', 'error');
    } finally {
      setSecurityLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    setSecurityLoading(true);
    try {
      const result = await resetPassword(user.email);
      if (result.success) {
        showToast('Password reset email sent!');
      } else {
        showToast(result.error, 'error');
      }
    } catch (error) {
      showToast('Failed to send password reset email.', 'error');
    } finally {
      setSecurityLoading(false);
    }
  };

  const handleDownloadData = () => {
    showToast('Data download feature coming soon!', 'info');
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      showToast('Account deletion feature coming soon!', 'info');
    }
  };

  const tabs = [
    { id: 'account', label: 'Account', icon: '👤' },
    { id: 'security', label: 'Security', icon: '🔒' },
    { id: 'notifications', label: 'Notifications', icon: '🔔' },
    { id: 'privacy', label: 'Privacy', icon: '🛡️' }
  ];

  return (
    <div className="settings-container">
      <div className="settings-content">
        <h1 className="settings-title">Settings</h1>
        
        {/* Toast Notification */}
        {toast.show && (
          <div className={`toast toast-${toast.type}`}>
            {toast.message}
          </div>
        )}

        {/* Tabs */}
        <div className="settings-tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="tab-icon">{tab.icon}</span>
              <span className="tab-label">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="settings-content-area">
          {/* Account Tab */}
          {activeTab === 'account' && (
            <div className="tab-content">
              <h2 className="tab-title">Account Information</h2>
              
              {/* Profile Photo Section */}
              <div className="profile-photo-section">
                <label className="section-label">Profile Photo</label>
                <ProfilePictureUpload
                  size="md"
                  currentPhotoURL={user?.photoURL}
                  onUpload={(photoURL) => {
                    showToast('Profile picture updated successfully!');
                  }}
                  onDelete={() => {
                    showToast('Profile picture deleted successfully!');
                  }}
                />
              </div>
              
              <form onSubmit={handleAccountSave} className="settings-form">
                <div className="form-group">
                  <label htmlFor="displayName" className="form-label">Display Name</label>
                  <input
                    type="text"
                    id="displayName"
                    className="form-input"
                    value={accountForm.displayName}
                    onChange={(e) => setAccountForm({...accountForm, displayName: e.target.value})}
                    placeholder="Enter your display name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="bio" className="form-label">Bio</label>
                  <textarea
                    id="bio"
                    className="form-textarea"
                    value={accountForm.bio}
                    onChange={(e) => setAccountForm({...accountForm, bio: e.target.value})}
                    placeholder="Tell us about yourself..."
                    rows="4"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="location" className="form-label">Location</label>
                  <input
                    type="text"
                    id="location"
                    className="form-input"
                    value={accountForm.location}
                    onChange={(e) => setAccountForm({...accountForm, location: e.target.value})}
                    placeholder="Your location"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="interests" className="form-label">Interests</label>
                  <input
                    type="text"
                    id="interests"
                    className="form-input"
                    value={accountForm.interests}
                    onChange={(e) => setAccountForm({...accountForm, interests: e.target.value})}
                    placeholder="Enter interests separated by commas"
                  />
                  <small className="form-help">Separate multiple interests with commas</small>
                </div>

                <div className="form-actions">
                  <button type="button" className="btn-secondary" onClick={handleAccountCancel}>
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary" disabled={loading}>
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="tab-content">
              <h2 className="tab-title">Security Settings</h2>
              
              <div className="security-section">
                <h3 className="section-subtitle">Email Verification</h3>
                <div className="security-item">
                  <div className="security-info">
                    <span className="security-label">Email Address</span>
                    <span className="security-value">{user.email}</span>
                  </div>
                  <div className="security-status">
                    {user.emailVerified ? (
                      <span className="status-verified">
                        <span className="status-icon">✓</span>
                        Verified
                      </span>
                    ) : (
                      <span className="status-unverified">
                        <span className="status-icon">⚠</span>
                        Unverified
                      </span>
                    )}
                  </div>
                </div>
                {!user.emailVerified && (
                  <button 
                    className="btn-secondary"
                    onClick={handleResendVerification}
                    disabled={securityLoading}
                  >
                    {securityLoading ? 'Sending...' : 'Resend Verification Email'}
                  </button>
                )}
              </div>

              <div className="security-section">
                <h3 className="section-subtitle">Password</h3>
                <button 
                  className="btn-secondary"
                  onClick={handlePasswordReset}
                  disabled={securityLoading}
                >
                  {securityLoading ? 'Sending...' : 'Change Password'}
                </button>
                <p className="security-help">We'll send you a password reset link via email.</p>
              </div>

              <div className="security-section">
                <h3 className="section-subtitle">Multi-Factor Authentication</h3>
                <div className="mfa-toggle">
                  <label className="toggle-label">
                    <input type="checkbox" className="toggle-input" />
                    <span className="toggle-slider"></span>
                    Enable MFA
                  </label>
                  <p className="security-help">Add an extra layer of security to your account.</p>
                </div>
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="tab-content">
              <h2 className="tab-title">Notification Preferences</h2>
              
              <div className="notification-section">
                <div className="notification-item">
                  <div className="notification-info">
                    <span className="notification-label">Newsletter</span>
                    <span className="notification-desc">Receive our monthly newsletter with apple insights</span>
                  </div>
                  <label className="toggle-label">
                    <input 
                      type="checkbox" 
                      className="toggle-input"
                      checked={profileData.preferences.newsletter}
                      onChange={(e) => handlePreferenceChange('newsletter', e.target.checked)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div className="notification-info">
                    <span className="notification-label">Replies</span>
                    <span className="notification-desc">Get notified when someone replies to your posts</span>
                  </div>
                  <label className="toggle-label">
                    <input 
                      type="checkbox" 
                      className="toggle-input"
                      checked={profileData.preferences.notifyReplies}
                      onChange={(e) => handlePreferenceChange('notifyReplies', e.target.checked)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div className="notification-info">
                    <span className="notification-label">Product Updates</span>
                    <span className="notification-desc">Stay informed about new features and improvements</span>
                  </div>
                  <label className="toggle-label">
                    <input 
                      type="checkbox" 
                      className="toggle-input"
                      checked={profileData.preferences.productUpdates}
                      onChange={(e) => handlePreferenceChange('productUpdates', e.target.checked)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Privacy Tab */}
          {activeTab === 'privacy' && (
            <div className="tab-content">
              <h2 className="tab-title">Privacy Settings</h2>
              
              <div className="privacy-section">
                <div className="privacy-item">
                  <div className="privacy-info">
                    <span className="privacy-label">Make my profile public</span>
                    <span className="privacy-desc">Allow others to view your profile information</span>
                  </div>
                  <label className="toggle-label">
                    <input 
                      type="checkbox" 
                      className="toggle-input"
                      checked={profileData.preferences.profilePublic}
                      onChange={(e) => handlePreferenceChange('profilePublic', e.target.checked)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>

              <div className="privacy-section">
                <h3 className="section-subtitle">Data Management</h3>
                <div className="privacy-actions">
                  <button className="btn-secondary" onClick={handleDownloadData}>
                    Download My Data
                  </button>
                  <p className="privacy-help">Download a copy of all your data.</p>
                </div>
                
                <div className="privacy-actions">
                  <button className="btn-danger" onClick={handleDeleteAccount}>
                    Delete My Account
                  </button>
                  <p className="privacy-help">Permanently delete your account and all associated data.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserSettings;
