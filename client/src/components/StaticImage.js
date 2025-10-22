// StaticImage.js - Completely static image component
import React from 'react';

const StaticImage = ({ accession, alt = "Apple Image", className = "" }) => {
  // Direct image URL without any API calls
  const imageUrl = `http://localhost:5001/images/default-apple.svg`;
  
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
        borderRadius: '8px',
        backgroundColor: '#f8f9fa'
      }}
      onError={(e) => {
        e.target.style.display = 'none';
        e.target.nextSibling.style.display = 'flex';
      }}
    />
  );
};

export default StaticImage;
