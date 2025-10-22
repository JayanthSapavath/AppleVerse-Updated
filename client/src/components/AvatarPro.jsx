import React, { useState, useRef, useEffect } from 'react';
import { updateProfile } from 'firebase/auth';
import { ref, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage';
import { auth, storage } from '../firebase/config';
import { compressToWebP, cropImage, stripEXIF, getGravatarURL } from '../utils/image';
import { useUser } from '../context/UserContext';
import ImageCropper from './ImageCropper';
import './AvatarPro.css';

const AvatarPro = ({ 
  size = 'md', 
  showUpload = true, 
  showGravatar = true,
  className = '' 
}) => {
  const { user, profileData, updateProfile: updateUserProfile } = useUser();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [previewImage, setPreviewImage] = useState(null);
  const [showCropper, setShowCropper] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const fileInputRef = useRef(null);

  // Size variants
  const sizes = {
    sm: 32,
    md: 48,
    lg: 128
  };

  const currentSize = sizes[size] || sizes.md;

  // Check if Firebase Storage is available
  const hasFirebaseStorage = () => {
    return storage !== null && user !== null;
  };

  // Get initials from display name or email
  const getInitials = () => {
    if (!user) return 'U';
    
    const name = user.displayName || user.email?.split('@')[0] || 'User';
    const tokens = name.trim().split(/\s+/);
    
    if (tokens.length >= 2) {
      return (tokens[0][0] + tokens[tokens.length - 1][0]).toUpperCase();
    }
    
    return name.charAt(0).toUpperCase();
  };

  // Show toast message
  const showToastMessage = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type }), 3000);
  };

  // Handle file selection
  const handleFileSelect = async (file) => {
    if (!file) return;

    // Validate file
    const maxSize = 3 * 1024 * 1024; // 3MB
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    
    if (file.size > maxSize) {
      showToastMessage('File size must be less than 3MB', 'error');
      return;
    }
    
    if (!allowedTypes.includes(file.type)) {
      showToastMessage('Only JPEG, PNG, and WebP images are allowed', 'error');
      return;
    }

    try {
      // Strip EXIF data
      const cleanFile = await stripEXIF(file);
      
      // Compress to WebP
      const compressedDataURL = await compressToWebP(cleanFile);
      setPreviewImage(compressedDataURL);
      setShowCropper(true);
    } catch (error) {
      showToastMessage(error.message || 'Failed to process image', 'error');
    }
  };

  // Handle drag and drop
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  // Handle crop completion
  const handleCropComplete = async (cropData) => {
    try {
      const croppedDataURL = await cropImage(previewImage, cropData);
      setPreviewImage(croppedDataURL);
      setShowCropper(false);
      await uploadImage(croppedDataURL);
    } catch (error) {
      showToastMessage('Failed to crop image', 'error');
    }
  };

  // Upload image to Firebase Storage or local storage
  const uploadImage = async (dataURL) => {
    setIsUploading(true);
    setUploadProgress(0);

    try {
      if (hasFirebaseStorage() && user) {
        // Upload to Firebase Storage
        await uploadToFirebase(dataURL);
      } else {
        // Store locally
        await uploadLocally(dataURL);
      }
      
      showToastMessage('Profile photo updated successfully!');
      setIsModalOpen(false);
      setPreviewImage(null);
    } catch (error) {
      showToastMessage(error.message || 'Failed to upload image', 'error');
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  // Upload to Firebase Storage
  const uploadToFirebase = async (dataURL) => {
    return new Promise((resolve, reject) => {
      // Convert data URL to blob
      fetch(dataURL)
        .then(res => res.blob())
        .then(blob => {
          const storageRef = ref(storage, `avatars/${user.uid}.webp`);
          const uploadTask = uploadBytesResumable(storageRef, blob);

          uploadTask.on('state_changed',
            (snapshot) => {
              const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
              setUploadProgress(progress);
            },
            (error) => {
              reject(error);
            },
            async () => {
              try {
                const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
                
                // Update Firebase Auth profile with cache busting
                const cacheBustedURL = downloadURL + `?t=${Date.now()}`;
                await updateProfile(auth.currentUser, {
                  photoURL: cacheBustedURL
                });

                // Update local profile
                updateUserProfile({ photoURL: cacheBustedURL });
                
                resolve();
              } catch (error) {
                reject(error);
              }
            }
          );
        })
        .catch(reject);
    });
  };

  // Upload locally (mock)
  const uploadLocally = async (dataURL) => {
    // Store in localStorage with timestamp to bust cache
    const photoURL = `${dataURL}?t=${Date.now()}`;
    updateUserProfile({ photoURL });
  };

  // Remove photo
  const handleRemovePhoto = async () => {
    try {
      if (hasFirebaseStorage() && user && user.photoURL) {
        // Delete from Firebase Storage
        const photoRef = ref(storage, `avatars/${user.uid}.webp`);
        await deleteObject(photoRef);
        
        // Update Firebase Auth
        await updateProfile(auth.currentUser, { photoURL: null });
      }
      
      // Update local profile
      updateUserProfile({ photoURL: null });
      
      showToastMessage('Profile photo removed');
      setIsModalOpen(false);
    } catch (error) {
      showToastMessage('Failed to remove photo', 'error');
    }
  };

  // Use Gravatar
  const handleUseGravatar = async () => {
    if (!user?.email) return;
    
    try {
      const gravatarURL = await getGravatarURL(user.email, currentSize);
      if (gravatarURL) {
        updateUserProfile({ photoURL: gravatarURL });
        showToastMessage('Gravatar profile photo set!');
        setIsModalOpen(false);
      } else {
        showToastMessage('No Gravatar found for this email', 'error');
      }
    } catch (error) {
      showToastMessage('Failed to load Gravatar', 'error');
    }
  };

  // Get avatar URL with cache busting
  const getAvatarURL = () => {
    if (!user?.photoURL) return null;
    
    // Add timestamp to bust cache
    const separator = user.photoURL.includes('?') ? '&' : '?';
    return `${user.photoURL}${separator}t=${Date.now()}`;
  };

  const avatarURL = getAvatarURL();

  return (
    <>
      <div 
        className={`avatar-pro avatar-pro-${size} ${className}`}
        onClick={showUpload ? () => setIsModalOpen(true) : undefined}
        style={{ cursor: showUpload ? 'pointer' : 'default' }}
      >
        {isUploading ? (
          <div className="avatar-skeleton">
            <div className="upload-progress">
              <div 
                className="progress-ring"
                style={{ '--progress': `${uploadProgress}%` }}
              >
                <span className="progress-text">{Math.round(uploadProgress)}%</span>
              </div>
            </div>
          </div>
        ) : avatarURL ? (
          <img 
            src={avatarURL} 
            alt={user?.displayName || 'User avatar'}
            className="avatar-image"
          />
        ) : (
          <div className="avatar-initials">
            {getInitials()}
          </div>
        )}
        
        {showUpload && (
          <div className="avatar-overlay">
            <span className="avatar-edit-icon">📷</span>
          </div>
        )}
      </div>

      {/* Avatar Manager Modal */}
      {isModalOpen && (
        <div className="avatar-modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="avatar-modal" onClick={(e) => e.stopPropagation()}>
            <div className="avatar-modal-header">
              <h3>Update Profile Photo</h3>
              <button 
                className="modal-close"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="avatar-modal-content">
              {showCropper ? (
                <ImageCropper
                  src={previewImage}
                  onCrop={handleCropComplete}
                  onCancel={() => setShowCropper(false)}
                  cropSize={currentSize}
                />
              ) : (
                <div className="upload-area">
                  <div 
                    className="drop-zone"
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                  >
                    <div className="drop-zone-content">
                      <span className="drop-icon">📷</span>
                      <h4>Upload a new photo</h4>
                      <p>Drag & drop or click to choose</p>
                      <p className="upload-hint">JPEG, PNG, WebP • Max 3MB</p>
                      
                      <button 
                        className="btn-primary"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isUploading}
                      >
                        Choose File
                      </button>
                    </div>
                  </div>

                  <div className="upload-options">
                    {showGravatar && (
                      <button 
                        className="btn-secondary"
                        onClick={handleUseGravatar}
                        disabled={isUploading}
                      >
                        Use Gravatar
                      </button>
                    )}
                    
                    {user?.photoURL && (
                      <button 
                        className="btn-danger"
                        onClick={handleRemovePhoto}
                        disabled={isUploading}
                      >
                        Remove Photo
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={(e) => handleFileSelect(e.target.files[0])}
        style={{ display: 'none' }}
      />

      {/* Toast notification */}
      {toast.show && (
        <div className={`avatar-toast avatar-toast-${toast.type}`}>
          {toast.message}
        </div>
      )}
    </>
  );
};

export default AvatarPro;
