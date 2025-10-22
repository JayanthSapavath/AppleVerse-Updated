import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { signOutUser } from "../firebase/auth";
import { useUser } from "../context/UserContext";
import "./Navbar.css";

const Navbar = () => {
  // State to track dark mode
  const [darkMode, setDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  // Removed unused isSearchFocused state
  const [showUserMenu, setShowUserMenu] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  
  // Use UserContext instead of local state
  const { user, isLoggedIn } = useUser();
  
  // Get avatar source with cache-busting
  const avatarSrc = user?.photoURL
    ? `${user.photoURL}${user?.avatarVersion ? `?v=${user.avatarVersion}` : ''}`
    : '/images/avatar-default.svg';

  // Mock search suggestions
  const searchSuggestions = [
    "Red Delicious", "Granny Smith", "Golden Delicious", "Honeycrisp", "Fuji",
    "Gala", "McIntosh", "Pink Lady", "Braeburn", "Jazz", "Ambrosia", "Cortland"
  ];

  // Handle scroll effect for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Dark mode effect
  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.body.classList.add("dark");
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove("dark");
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showUserMenu && !event.target.closest('.user-menu-container')) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showUserMenu]);

  // Update localStorage when user state changes
  useEffect(() => {
    if (isLoggedIn) {
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userEmail', user?.email || '');
      localStorage.setItem('userDisplayName', user?.displayName || '');
    } else {
      localStorage.removeItem('isLoggedIn');
      localStorage.removeItem('userEmail');
      localStorage.removeItem('userDisplayName');
    }
  }, [isLoggedIn, user]);

  // Filter search suggestions based on query
  const filteredSuggestions = searchSuggestions.filter(suggestion =>
    suggestion.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 6); // Show max 6 suggestions

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Check if current path is active
  const isActive = (path) => {
    return location.pathname === path;
  };

  // Handle search input
  const handleSearchInput = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    setShowSearchSuggestions(value.length > 0);
  };

  // Handle search submission
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setShowSearchSuggestions(false);
      setSearchQuery("");
    }
  };

  // Handle suggestion click
  const handleSuggestionClick = (suggestion) => {
    navigate(`/search?q=${encodeURIComponent(suggestion)}`);
    setShowSearchSuggestions(false);
    setSearchQuery("");
  };

  // Handle sign out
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

  // Toggle user menu
  const toggleUserMenu = () => {
    setShowUserMenu(!showUserMenu);
  };

  // Handle search focus/blur
  const handleSearchFocus = () => {
    if (searchQuery.length > 0) {
      setShowSearchSuggestions(true);
    }
  };

  const handleSearchBlur = () => {
    // Delay hiding suggestions to allow clicks
    setTimeout(() => setShowSearchSuggestions(false), 200);
  };

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="logo">🍏 AppleVerse</div>

            <ul className="nav-links">
              <li>
                <Link
                  to="/"
                  className={isActive('/') ? 'active' : ''}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/data-view"
                  className={isActive('/data-view') ? 'active' : ''}
                >
                  Varieties
                </Link>
              </li>
              <li>
                <Link
                  to="/community"
                  className={isActive('/community') ? 'active' : ''}
                >
                  Community
                </Link>
              </li>
              <li>
                <Link
                  to="/fun"
                  className={isActive('/fun') ? 'active' : ''}
                  title="Play Apple Catcher game"
                >
                  🎮 Play
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className={isActive('/about') ? 'active' : ''}
                >
                  About
                </Link>
              </li>
              {/* Admin link - only show if logged in and has admin role */}
              {isLoggedIn && (
                <li>
                  <Link
                    to="/admin-login"
                    className={isActive('/admin-login') ? 'active' : ''}
                  >
                    Admin
                  </Link>
                </li>
              )}
            </ul>

        {/* Search Bar */}
        <div className="navbar-search">
          <form onSubmit={handleSearchSubmit} className="search-form">
            <div className="search-input-container">
              <input
                type="text"
                placeholder="Search apples…"
                value={searchQuery}
                onChange={handleSearchInput}
                onFocus={handleSearchFocus}
                onBlur={handleSearchBlur}
                className="search-input"
              />
              <button type="submit" className="search-button">
                <span className="search-icon">🔍</span>
              </button>
              
              {/* Search Suggestions Dropdown */}
              {showSearchSuggestions && filteredSuggestions.length > 0 && (
                <div className="search-suggestions">
                  {filteredSuggestions.map((suggestion, index) => (
                    <div
                      key={index}
                      className="search-suggestion-item"
                      onClick={() => handleSuggestionClick(suggestion)}
                    >
                      {suggestion}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </form>
        </div>

            {/* Authentication */}
            <div className="navbar-auth">
              {isLoggedIn ? (
                <div className="user-menu-container">
                  <button 
                    className="nav-avatar-btn" 
                    aria-label="Open user menu"
                    onClick={toggleUserMenu}
                  >
                    <img
                      src={avatarSrc}
                      alt="Profile"
                      className="nav-avatar"
                      width={36}
                      height={36}
                      onError={(e) => (e.currentTarget.src = '/images/avatar-default.svg')}
                    />
                  </button>
                  {showUserMenu && (
                    <div className="user-menu">
                      <div className="user-menu-header">
                        <div className="user-info">
                          <div className="user-name">{user?.displayName || user?.email?.split('@')[0]}</div>
                          <div className="user-email">{user?.email}</div>
                        </div>
                      </div>
                      <div className="user-menu-divider"></div>
                      <Link 
                        to="/profile" 
                        className="user-menu-item"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <span className="menu-icon">👤</span>
                        Profile
                      </Link>
                      <Link 
                        to="/settings" 
                        className="user-menu-item"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <span className="menu-icon">⚙️</span>
                        Settings
                      </Link>
                      {localStorage.getItem('isLoggedIn') && (
                        <Link 
                          to="/admin-login" 
                          className="user-menu-item"
                          onClick={() => setShowUserMenu(false)}
                        >
                          <span className="menu-icon">🔧</span>
                          Admin
                        </Link>
                      )}
                      <div className="user-menu-divider"></div>
                      <button 
                        className="user-menu-item sign-out-item"
                        onClick={handleSignOut}
                      >
                        <span className="menu-icon">🚪</span>
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link 
                  to="/signin" 
                  className="auth-button sign-in-button"
                >
                  Sign In
                </Link>
              )}
            </div>


        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn"
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'active' : ''}`}>
        {/* Mobile Search */}
        <div className="mobile-search-section">
          <form onSubmit={handleSearchSubmit} className="mobile-search-form">
            <div className="mobile-search-input-container">
              <input
                type="text"
                placeholder="Search apples…"
                value={searchQuery}
                onChange={handleSearchInput}
                className="mobile-search-input"
              />
              <button type="submit" className="mobile-search-button">
                <span className="search-icon">🔍</span>
              </button>
            </div>
          </form>
        </div>

            <ul className="mobile-nav-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/data-view">Varieties</Link>
              </li>
              <li>
                <Link to="/community">Community</Link>
              </li>
              <li>
                <Link to="/fun">🎮 Play</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              {/* Admin link - only show if logged in */}
              {isLoggedIn && (
                <li>
                  <Link to="/admin-login">Admin</Link>
                </li>
              )}
              <li className="mobile-auth-item">
                {isLoggedIn ? (
                  <div className="mobile-avatar-container">
                    <div className="mobile-user-info">
                      <span className="mobile-user-name">{user?.displayName}</span>
                      <span className="mobile-user-email">{user?.email}</span>
                    </div>
                    <div className="mobile-auth-links">
                      <Link to="/profile" className="mobile-auth-link">Profile</Link>
                      <Link to="/settings" className="mobile-auth-link">Settings</Link>
                      {localStorage.getItem('isLoggedIn') && (
                        <Link to="/admin-login" className="mobile-auth-link">Admin</Link>
                      )}
                      <button 
                        className="mobile-auth-button sign-out-button"
                        onClick={handleSignOut}
                      >
                        Sign Out
                      </button>
                    </div>
                  </div>
                ) : (
                  <Link 
                    to="/signin" 
                    className="mobile-auth-button sign-in-button"
                  >
                    Sign In
                  </Link>
                )}
              </li>
        </ul>
      </div>
    </>
  );
};

export default Navbar;