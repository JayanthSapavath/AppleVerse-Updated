import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signOutUser } from '../firebase/auth';
import './AvatarDropdown.css';

const AvatarDropdown = ({ user }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSignOut = async () => {
    try {
      await signOutUser();
      navigate('/');
    } catch (error) {
      console.error('Sign out error:', error);
      // Fallback to local sign out
      localStorage.removeItem('isLoggedIn');
      localStorage.removeItem('userEmail');
      localStorage.removeItem('userDisplayName');
      navigate('/');
    }
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getDisplayName = () => {
    return user?.displayName || user?.email?.split('@')[0] || 'User';
  };

  return (
    <div className="avatar-dropdown" ref={dropdownRef}>
      <button
        className="avatar-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="User menu"
        aria-expanded={isOpen}
      >
        {user?.photoURL ? (
          <img 
            src={user.photoURL} 
            alt={getDisplayName()}
            className="avatar-image"
          />
        ) : (
          <div className="avatar-initials">
            {getInitials(getDisplayName())}
          </div>
        )}
      </button>

      {isOpen && (
        <div className="avatar-dropdown-menu">
          <div className="dropdown-header">
            <div className="user-info">
              <div className="user-name">{getDisplayName()}</div>
              <div className="user-email">{user?.email}</div>
            </div>
          </div>
          
          <div className="dropdown-divider"></div>
          
          <Link 
            to="/profile" 
            className="dropdown-item"
            onClick={() => setIsOpen(false)}
          >
            <span className="dropdown-icon">👤</span>
            Profile
          </Link>
          
          <Link 
            to="/settings" 
            className="dropdown-item"
            onClick={() => setIsOpen(false)}
          >
            <span className="dropdown-icon">⚙️</span>
            Settings
          </Link>
          
          {/* Keep existing Admin link if user has admin access */}
          {localStorage.getItem('isLoggedIn') && (
            <Link 
              to="/admin-login" 
              className="dropdown-item"
              onClick={() => setIsOpen(false)}
            >
              <span className="dropdown-icon">🔧</span>
              Admin
            </Link>
          )}
          
          <div className="dropdown-divider"></div>
          
          <button 
            className="dropdown-item sign-out-item"
            onClick={handleSignOut}
          >
            <span className="dropdown-icon">🚪</span>
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
};

export default AvatarDropdown;
