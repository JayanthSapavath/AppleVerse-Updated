// GoogleDriveImage.js - Component to display images from Google Drive
import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const GoogleDriveImage = ({ accession, alt = "Apple Image", className = "", fallbackSrc = "/images/default-apple.jpg" }) => {
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchImageUrl = useCallback(async () => {
    if (!accession) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(false);
      const response = await axios.get(`http://localhost:5001/apple-image/${accession}`);
      
      if (response.data.imageUrl) {
        setImageUrl(response.data.imageUrl);
      } else {
        setError(true);
      }
    } catch (err) {
      console.log(`No image found for ${accession}`);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [accession]);

  useEffect(() => {
    fetchImageUrl();
  }, [fetchImageUrl]);

  // Show loading state
  if (loading) {
    return (
      <div className={`image-placeholder ${className}`} style={{ 
        width: '100%', 
        height: '200px', 
        backgroundColor: '#f0f0f0', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        border: '1px solid #ddd',
        borderRadius: '8px'
      }}>
        <div style={{ color: '#666', fontSize: '14px' }}>Loading...</div>
      </div>
    );
  }

  // Show fallback image if error or no URL
  if (error || !imageUrl) {
    return (
      <img
        src={fallbackSrc}
        alt={alt}
        className={className}
        style={{ 
          width: '100%', 
          height: '200px', 
          objectFit: 'cover',
          border: '1px solid #ddd',
          borderRadius: '8px'
        }}
        onError={(e) => {
          e.target.src = fallbackSrc;
        }}
      />
    );
  }

  // Show the actual image
  return (
    <img
      src={imageUrl}
      alt={alt}
      className={className}
      style={{ 
        width: '100%', 
        height: '200px', 
        objectFit: 'cover',
        border: '1px solid #ddd',
        borderRadius: '8px'
      }}
      onError={(e) => {
        e.target.src = fallbackSrc;
        setError(true);
      }}
    />
  );
};

export default GoogleDriveImage;
