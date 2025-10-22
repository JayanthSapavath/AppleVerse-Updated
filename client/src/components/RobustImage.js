// RobustImage.js - More robust image component with better error handling
import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const RobustImage = ({ accession, alt = "Apple Image", className = "" }) => {
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const fetchImageUrl = useCallback(async () => {
    if (!accession) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(false);
      
      // Add a small delay to prevent overwhelming the server
      await new Promise(resolve => setTimeout(resolve, Math.random() * 100));
      
      const response = await axios.get(`http://localhost:5001/api/images/${accession}`, {
        timeout: 10000, // 10 second timeout
        headers: {
          'Cache-Control': 'no-cache'
        }
      });
      
      if (response.data.imageUrl) {
        setImageUrl(response.data.imageUrl);
      } else {
        setError(true);
      }
    } catch (err) {
      console.log(`Image fetch error for ${accession}:`, err.message);
      
      // Retry logic for network errors
      if (retryCount < 2 && (err.code === 'NETWORK_ERROR' || err.message.includes('Network Error'))) {
        setRetryCount(prev => prev + 1);
        setTimeout(() => {
          fetchImageUrl();
        }, 1000 * retryCount); // Exponential backoff
        return;
      }
      
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [accession, retryCount]);

  useEffect(() => {
    fetchImageUrl();
  }, [fetchImageUrl]);

  if (loading) {
    return (
      <div className={`image-placeholder ${className}`} style={{ 
        width: '100%', 
        height: '200px', 
        backgroundColor: '#f8f9fa', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        border: '1px solid #dee2e6',
        borderRadius: '8px'
      }}>
        <div style={{ color: '#6c757d', fontSize: '14px' }}>
          {retryCount > 0 ? `Retrying... (${retryCount})` : 'Loading...'}
        </div>
      </div>
    );
  }

  if (error || !imageUrl) {
    return (
      <div className={`image-placeholder ${className}`} style={{ 
        width: '100%', 
        height: '200px', 
        backgroundColor: '#f8f9fa', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        border: '1px solid #dee2e6',
        borderRadius: '8px',
        flexDirection: 'column'
      }}>
        <div style={{ color: '#dc3545', fontSize: '12px', textAlign: 'center' }}>
          <div>🍏</div>
          <div>No Image</div>
          <div style={{ fontSize: '10px', color: '#6c757d' }}>{accession}</div>
        </div>
      </div>
    );
  }

  return (
    <img
      src={imageUrl}
      alt={alt}
      className={className}
      style={{ 
        width: '100%', 
        height: '200px', 
        objectFit: 'cover',
        border: '1px solid #dee2e6',
        borderRadius: '8px'
      }}
      onError={(e) => {
        console.log(`Image load error for ${accession}:`, e.target.src);
        setError(true);
      }}
    />
  );
};

export default RobustImage;
