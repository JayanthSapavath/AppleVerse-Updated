// StableImage.js - Stable image component without blinking
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const StableImage = ({ accession, alt = "Apple Image", className = "" }) => {
  const [imageUrl, setImageUrl] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const fetchImage = async () => {
      if (!accession) return;
      
      try {
        const response = await axios.get(`http://localhost:5001/apple-image/${accession}`);
        if (response.data.imageUrl) {
          setImageUrl(response.data.imageUrl);
        }
      } catch (error) {
        console.log(`Image not found for ${accession}`);
        // Use default image
        setImageUrl('/images/default-apple.jpg');
      }
    };

    fetchImage();
  }, [accession]);

  const handleImageLoad = () => {
    setIsLoaded(true);
  };

  const handleImageError = () => {
    setImageUrl('/images/default-apple.jpg');
    setIsLoaded(true);
  };

  return (
    <div style={{ 
      width: '100%', 
      height: '200px', 
      backgroundColor: '#f8f9fa',
      border: '1px solid #dee2e6',
      borderRadius: '8px',
      overflow: 'hidden',
      position: 'relative'
    }}>
      {imageUrl && (
        <img
          src={imageUrl}
          alt={alt}
          className={className}
          style={{ 
            width: '100%', 
            height: '100%', 
            objectFit: 'cover',
            opacity: isLoaded ? 1 : 0,
            transition: 'opacity 0.3s ease'
          }}
          onLoad={handleImageLoad}
          onError={handleImageError}
        />
      )}
      
      {!isLoaded && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: '#6c757d',
          fontSize: '14px'
        }}>
          Loading...
        </div>
      )}
    </div>
  );
};

export default StableImage;
