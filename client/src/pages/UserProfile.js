import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import '../styles/UserProfile.css';

const UserProfile = () => {
  const { user, profileData, isLoggedIn } = useUser();
  const navigate = useNavigate();
  
  // Get avatar source with cache-busting
  const avatarSrc = user?.photoURL
    ? `${user.photoURL}${user?.avatarVersion ? `?v=${user.avatarVersion}` : ''}`
    : '/images/avatar-default-large.svg';

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/signin');
    }
  }, [isLoggedIn, navigate]);

  if (!isLoggedIn || !user) {
    return null; // Will redirect to signin
  }

  const getDisplayName = () => {
    return user?.displayName || user?.email?.split('@')[0] || 'User';
  };

  const getInterests = () => {
    if (!profileData.interests || profileData.interests.length === 0) {
      return ['Add your interests in Settings.'];
    }
    return profileData.interests;
  };

  const getBio = () => {
    return profileData.bio || 'Add your bio in Settings.';
  };

  const getLocation = () => {
    return profileData.location || 'Add your location in Settings.';
  };

  return (
    <div className="profile-container">
      <div className="profile-layout">
        {/* Left Side - Apple Visual Collage */}
        <div className="profile-visual">
          <div className="apple-collage">
            <div className="apple-image">
              <img src="/images/apple1.jpg" alt="Adams Apple" />
            </div>
            <div className="apple-image">
              <img src="/images/apple2.jpg" alt="MAL0622 Apple" />
            </div>
            <div className="apple-image">
              <img src="/images/apple3.jpg" alt="MAL0626 Apple" />
            </div>
            <div className="apple-image">
              <img src="/images/apple4.jpg" alt="Alexis Apple" />
            </div>
            <div className="apple-image">
              <img src="/images/apple5.jpg" alt="Adams Apple Back" />
            </div>
            <div className="apple-image">
              <img src="/images/apple6.jpg" alt="MAL0622 Apple Back" />
            </div>
            <div className="apple-image">
              <img src="/images/apple7.jpg" alt="Alexis Apple Front" />
            </div>
            <div className="apple-image">
              <img src="/images/apple8.jpg" alt="Almey Apple" />
            </div>
            <div className="apple-image">
              <img src="/images/apple9.jpg" alt="Amisk Apple" />
            </div>
            <div className="apple-image">
              <img src="/images/apple10.jpg" alt="Ananas Reinette Apple" />
            </div>
          </div>
        </div>

        {/* Right Side - Profile Content */}
        <div className="profile-content">
          {/* Header Section */}
          <header className="profile-header">
            <img
              src={avatarSrc}
              alt="User"
              className="profile-avatar"
              width={96}
              height={96}
              onError={(e) => (e.currentTarget.src = '/images/avatar-default-large.svg')}
            />
            <div className="profile-meta">
              <h1>{getDisplayName()}</h1>
              <p>
                {user.email}
                {user.emailVerified && (
                  <span className="verified-badge">
                    <span className="verified-icon">✓</span>
                    Verified
                  </span>
                )}
              </p>
            </div>
          </header>

          {/* About Section */}
          <div className="profile-section">
            <h2 className="section-title">About</h2>
            <div className="about-content">
              <div className="about-item">
                <label className="about-label">Bio</label>
                <p className="about-text">{getBio()}</p>
              </div>
              <div className="about-item">
                <label className="about-label">Location</label>
                <p className="about-text">{getLocation()}</p>
              </div>
              <div className="about-item">
                <label className="about-label">Interests</label>
                <div className="interests-container">
                  {getInterests().map((interest, index) => (
                    <span 
                      key={index}
                      className={`interest-chip ${!profileData.interests || profileData.interests.length === 0 ? 'placeholder' : ''}`}
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Saved Items Section */}
          <div className="profile-section">
            <h2 className="section-title">Saved Items</h2>
            <div className="saved-items-grid">
              <div className="saved-item-card">
                <div className="saved-item-icon">🍎</div>
                <h3>Saved Varieties</h3>
                <p>Your favorite apple varieties will appear here.</p>
                <span className="saved-count">0 saved</span>
              </div>
              <div className="saved-item-card">
                <div className="saved-item-icon">🔍</div>
                <h3>Search History</h3>
                <p>Your recent searches will be saved here.</p>
                <span className="saved-count">0 searches</span>
              </div>
            </div>
          </div>

          {/* Recent Activity Section */}
          <div className="profile-section">
            <h2 className="section-title">Recent Activity</h2>
            <div className="activity-list">
              <div className="activity-card">
                <div className="activity-icon">👀</div>
                <div className="activity-content">
                  <h4>Recently Viewed</h4>
                  <p>Your recently viewed apple varieties will appear here.</p>
                  <span className="activity-time">No recent views</span>
                </div>
              </div>
              <div className="activity-card">
                <div className="activity-icon">💬</div>
                <div className="activity-content">
                  <h4>Your Posts & Comments</h4>
                  <p>Your community posts and comments will appear here.</p>
                  <span className="activity-time">No posts yet</span>
                </div>
              </div>
              <div className="activity-card">
                <div className="activity-icon">🤖</div>
                <div className="activity-content">
                  <h4>AI Recommendations</h4>
                  <p>Your personalized apple recommendations will appear here.</p>
                  <span className="activity-time">No recommendations yet</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
