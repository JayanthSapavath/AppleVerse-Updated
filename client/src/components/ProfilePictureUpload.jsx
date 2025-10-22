import React, { useState, useRef, useCallback, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import './ProfilePictureUpload.css';

const ProfilePictureUpload = ({ onUpload, onDelete, currentPhotoURL, size = 'lg' }) => {
  const { user, setUser, updateUserProfile, refreshUserProfilePicture } = useUser();
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState(null);
  const [localPhotoURL, setLocalPhotoURL] = useState(() => {
    if (currentPhotoURL) {
      return currentPhotoURL.startsWith('http') 
        ? currentPhotoURL 
        : `http://localhost:5001${currentPhotoURL}`;
    }
    return null;
  });
  const fileInputRef = useRef(null);

  // Update local photo URL when currentPhotoURL prop changes
  useEffect(() => {
    if (currentPhotoURL) {
      // Convert relative URL to full URL if needed
      const fullURL = currentPhotoURL.startsWith('http') 
        ? currentPhotoURL 
        : `http://localhost:5001${currentPhotoURL}`;
      setLocalPhotoURL(fullURL);
    } else {
      setLocalPhotoURL(null);
    }
  }, [currentPhotoURL]);

  // File validation
  const validateFile = (file) => {
    const maxSize = 5 * 1024 * 1024; // 5MB
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    
    if (!allowedTypes.includes(file.type)) {
      throw new Error('Please upload a valid image file (JPEG, PNG, or WebP)');
    }
    
    if (file.size > maxSize) {
      throw new Error('File size must be less than 5MB');
    }
    
    return true;
  };

  // Handle file selection
  const handleFileSelect = useCallback(async (file) => {
    try {
      setError(null);
      validateFile(file);
      
      if (!user?.uid) {
        throw new Error('User not authenticated');
      }
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target.result);
      reader.readAsDataURL(file);
      
      // Upload file
      setIsUploading(true);
      const formData = new FormData();
      formData.append('profilePicture', file);
      formData.append('userId', user.uid);
      
      console.log('Uploading profile picture for user:', user.uid);
      
      const response = await fetch('http://localhost:5001/api/profile-picture/upload', {
        method: 'POST',
        body: formData,
      });
      
      console.log('Upload response status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Upload error response:', errorText);
        throw new Error(`Failed to upload profile picture: ${response.status}`);
      }
      
      const result = await response.json();
      console.log('Upload result:', result);
      
      // Convert relative URL to full URL for display
      const fullPhotoURL = result.photoURL.startsWith('http') 
        ? result.photoURL 
        : `http://localhost:5001${result.photoURL}`;
      
      // Update global state immediately with cache-busting
      console.log('Updating user context with photoURL:', fullPhotoURL);
      setUser((prev) => {
        const next = { 
          ...(prev || {}), 
          photoURL: fullPhotoURL, 
          avatarVersion: Date.now() 
        };
        localStorage.setItem("av_user", JSON.stringify(next)); // Keep in sync
        return next;
      });
      console.log('User context updated');
      
      // Update local state immediately
      setLocalPhotoURL(fullPhotoURL);
      
      // Call parent callback
      if (onUpload) {
        console.log('Calling parent onUpload callback');
        onUpload(fullPhotoURL);
      }
      
      setPreview(null);
      setIsUploading(false);
      
    } catch (err) {
      console.error('Profile picture upload error:', err);
      setError(err.message);
      setIsUploading(false);
      setPreview(null);
    }
  }, [user?.uid, updateUserProfile, refreshUserProfilePicture, onUpload]);

  // Handle drag and drop
  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  }, [handleFileSelect]);

  // Handle file input change
  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  };

  // Handle delete
  const handleDelete = async () => {
    try {
      setIsUploading(true);
      setError(null);
      
      if (!user?.uid) {
        throw new Error('User not authenticated');
      }
      
      console.log('Deleting profile picture for user:', user.uid);
      
      const response = await fetch('http://localhost:5001/api/profile-picture/delete', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId: user.uid }),
      });
      
      console.log('Delete response status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Delete error response:', errorText);
        throw new Error(`Failed to delete profile picture: ${response.status}`);
      }
      
      const result = await response.json();
      console.log('Delete result:', result);
      
      // Update global state immediately
      setUser((prev) => {
        const next = { 
          ...(prev || {}), 
          photoURL: null, 
          avatarVersion: Date.now() 
        };
        localStorage.setItem("av_user", JSON.stringify(next)); // Keep in sync
        return next;
      });
      
      // Update local state immediately
      setLocalPhotoURL(null);
      
      // Call parent callback
      if (onDelete) {
        onDelete();
      }
      
      setIsUploading(false);
      
    } catch (err) {
      console.error('Profile picture delete error:', err);
      setError(err.message);
      setIsUploading(false);
    }
  };

  // Get initials for fallback
  const getInitials = () => {
    if (user?.displayName) {
      return user.displayName.split(' ').map(n => n[0]).join('').toUpperCase();
    }
    if (user?.email) {
      return user.email.split('@')[0].substring(0, 2).toUpperCase();
    }
    return 'U';
  };

  const displayPhoto = preview || localPhotoURL;
  
  // Add cache-busting to display photo (only if needed)
  const getDisplayPhotoSrc = () => {
    if (!displayPhoto) return null;
    // Only add cache-busting if the URL doesn't already have a timestamp
    if (displayPhoto.includes('t=') || displayPhoto.includes('v=')) return displayPhoto;
    const separator = displayPhoto.includes('?') ? '&' : '?';
    return `${displayPhoto}${separator}v=${Date.now()}`;
  };

  return (
    <div className={`profile-picture-upload ${size}`}>
      <div className="profile-picture-container">
        {/* Current/Preview Image */}
        <div className="profile-picture-display">
          {displayPhoto ? (
            <img 
              src={getDisplayPhotoSrc()} 
              alt="Profile" 
              className="profile-picture-image"
            />
          ) : (
            <div className="profile-picture-fallback">
              <span className="profile-picture-initials">{getInitials()}</span>
            </div>
          )}
          
          {/* Upload Overlay */}
          <div 
            className={`upload-overlay ${dragActive ? 'drag-active' : ''}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="upload-content">
              {isUploading ? (
                <div className="upload-spinner">
                  <div className="spinner"></div>
                  <span>Uploading...</span>
                </div>
              ) : (
                <div className="upload-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="profile-picture-actions">
          <button 
            type="button"
            className="upload-btn"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
          >
            {localPhotoURL ? 'Change Photo' : 'Upload Photo'}
          </button>
          
          {localPhotoURL && (
            <button 
              type="button"
              className="delete-btn"
              onClick={handleDelete}
              disabled={isUploading}
            >
              Delete Photo
            </button>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="upload-error">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="15" y1="9" x2="9" y2="15"></line>
              <line x1="9" y1="9" x2="15" y2="15"></line>
            </svg>
            <span>{error}</span>
          </div>
        )}

        {/* File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/webp"
          onChange={handleFileInputChange}
          style={{ display: 'none' }}
        />
      </div>

      {/* Instructions */}
      <div className="upload-instructions">
        <p>Click to upload or drag and drop</p>
        <p className="upload-hint">PNG, JPG, WebP up to 5MB</p>
      </div>
    </div>
  );
};

export default ProfilePictureUpload;
