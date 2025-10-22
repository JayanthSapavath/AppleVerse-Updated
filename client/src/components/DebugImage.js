// DebugImage.js - Debug version of image component
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DebugImage = ({ accession, alt = "Apple Image", className = "" }) => {
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [debugInfo, setDebugInfo] = useState('');

  useEffect(() => {
    const fetchImage = async () => {
      if (!accession) {
        setDebugInfo('No accession provided');
        setLoading(false);
        return;
      }
      
      try {
        setDebugInfo(`Fetching image for ${accession}...`);
        const response = await axios.get(`http://localhost:5001/api/images/${accession}`);
        
        setDebugInfo(`API Response: ${JSON.stringify(response.data)}`);
        
        if (response.data.imageUrl) {
          setImageUrl(response.data.imageUrl);
          setDebugInfo(`Image URL set: ${response.data.imageUrl}`);
        } else {
          setError(true);
          setDebugInfo('No image URL in response');
        }
      } catch (error) {
        console.error(`Image fetch error for ${accession}:`, error);
        setDebugInfo(`Error: ${error.message}`);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchImage();
  }, [accession]);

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
      {/* Debug info */}
      <div style={{
        position: 'absolute',
        top: '5px',
        left: '5px',
        backgroundColor: 'rgba(0,0,0,0.7)',
        color: 'white',
        padding: '2px 5px',
        fontSize: '10px',
        borderRadius: '3px',
        zIndex: 10
      }}>
        {debugInfo}
      </div>
      
      {/* Loading state */}
      {loading && (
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
      
      {/* Error state */}
      {error && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: '#dc3545',
          fontSize: '14px',
          textAlign: 'center'
        }}>
          <div>❌ Error</div>
          <div style={{ fontSize: '10px' }}>{debugInfo}</div>
        </div>
      )}
      
      {/* Image */}
      {imageUrl && !loading && !error && (
        <img
          src={imageUrl}
          alt={alt}
          className={className}
          style={{ 
            width: '100%', 
            height: '100%', 
            objectFit: 'cover'
          }}
          onLoad={() => setDebugInfo('Image loaded successfully')}
          onError={(e) => {
            setDebugInfo(`Image load error: ${e.target.src}`);
            setError(true);
          }}
        />
      )}
    </div>
  );
};

export default DebugImage;
