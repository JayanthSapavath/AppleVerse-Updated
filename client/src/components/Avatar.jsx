import React from 'react';
import './Avatar.css';

const Avatar = ({ 
  size = 'md', 
  src, 
  name, 
  className = '',
  onClick,
  loading = false,
  'aria-label': ariaLabel = 'User avatar'
}) => {
  // Add cache-busting timestamp to image URL (only if needed)
  const getImageSrc = () => {
    if (!src) return null;
    // Only add cache-busting if the URL doesn't already have a timestamp
    if (src.includes('t=') || src.includes('v=')) return src;
    const separator = src.includes('?') ? '&' : '?';
    return `${src}${separator}v=${Date.now()}`;
  };
  
  // Size mapping
  const sizes = {
    sm: 32,
    md: 96,
    lg: 128
  };

  const pixelSize = sizes[size] || sizes.md;

  // Get initials from name or email
  const getInitials = () => {
    if (!name) return 'U';
    
    const cleanName = name.trim();
    const tokens = cleanName.split(/\s+/);
    
    if (tokens.length >= 2) {
      // First char of first token + first char of last token
      return (tokens[0][0] + tokens[tokens.length - 1][0]).toUpperCase();
    }
    
    // Single token or email
    if (cleanName.includes('@')) {
      // Email: use first character before @
      return cleanName.split('@')[0].charAt(0).toUpperCase();
    }
    
    // Single name: use first two characters
    return cleanName.slice(0, 2).toUpperCase();
  };

  // Calculate font size based on avatar size
  const getFontSize = () => {
    switch (size) {
      case 'sm': return '12px';
      case 'md': return '24px';
      case 'lg': return '32px';
      default: return '24px';
    }
  };

  const avatarContent = loading ? (
    <div
      className="avatar-skeleton"
      style={{
        width: pixelSize,
        height: pixelSize,
      }}
    >
      <div className="skeleton-pulse"></div>
    </div>
  ) : src ? (
    <img
      src={getImageSrc()}
      alt={name || 'User avatar'}
      className="avatar-image"
      decoding="async"
      loading="lazy"
      onError={(e) => {
        // Fallback to default avatar if image fails to load
        e.target.src = '/images/avatar-default.svg';
      }}
    />
  ) : (
    <div
      className="avatar-initials"
      style={{
        fontSize: getFontSize(),
      }}
    >
      {getInitials()}
    </div>
  );

  return (
    <div
      className={`avatar avatar-${size} ${className}`}
      style={{
        width: pixelSize,
        height: pixelSize,
      }}
      onClick={onClick}
      aria-label={ariaLabel}
      role={onClick ? 'button' : 'img'}
      tabIndex={onClick ? 0 : undefined}
    >
      {avatarContent}
    </div>
  );
};

export default Avatar;
