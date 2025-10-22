// AdminImageManagement.js - Admin interface for image management
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminImageManagement = () => {
  const [images, setImages] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedFile, setSelectedFile] = useState(null);
  const [newImage, setNewImage] = useState({
    accessionNumber: '',
    cloudUrl: ''
  });
  const [editingImage, setEditingImage] = useState(null);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/images');
      setImages(response.data.images || {});
    } catch (error) {
      console.error('Error fetching images:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e) => {
    e.preventDefault();
    
    if (!newImage.accessionNumber) {
      alert('Please enter an accession number');
      return;
    }

    const formData = new FormData();
    formData.append('accessionNumber', newImage.accessionNumber);
    
    if (selectedFile) {
      formData.append('image', selectedFile);
    }
    
    if (newImage.cloudUrl) {
      formData.append('cloudUrl', newImage.cloudUrl);
    }

    try {
      const response = await axios.post('http://localhost:5001/api/images', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      if (response.data.success) {
        alert('Image added successfully!');
        setNewImage({ accessionNumber: '', cloudUrl: '' });
        setSelectedFile(null);
        fetchImages();
      }
    } catch (error) {
      console.error('Error adding image:', error);
      alert('Error adding image');
    }
  };

  const handleDeleteImage = async (accession) => {
    if (!window.confirm(`Are you sure you want to delete image for ${accession}?`)) {
      return;
    }

    try {
      const response = await axios.delete(`http://localhost:5001/api/images/${accession}`);
      
      if (response.data.success) {
        alert('Image deleted successfully!');
        fetchImages();
      }
    } catch (error) {
      console.error('Error deleting image:', error);
      alert('Error deleting image');
    }
  };

  const handleSyncImages = async () => {
    try {
      const response = await axios.post('http://localhost:5001/api/images/sync');
      
      if (response.data.success) {
        alert(`Synced ${response.data.syncedCount} images!`);
        fetchImages();
      }
    } catch (error) {
      console.error('Error syncing images:', error);
      alert('Error syncing images');
    }
  };

  if (loading) {
    return <div className="loading">Loading images...</div>;
  }

  return (
    <div className="admin-image-management">
      <h2>Image Management</h2>
      
      {/* Add New Image */}
      <div className="add-image-section">
        <h3>Add New Image</h3>
        <form onSubmit={handleFileUpload}>
          <div className="form-group">
            <label>Accession Number:</label>
            <input
              type="text"
              value={newImage.accessionNumber}
              onChange={(e) => setNewImage({...newImage, accessionNumber: e.target.value})}
              placeholder="e.g., MAL0100"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Upload Image File:</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setSelectedFile(e.target.files[0])}
            />
          </div>
          
          <div className="form-group">
            <label>OR Google Drive URL:</label>
            <input
              type="url"
              value={newImage.cloudUrl}
              onChange={(e) => setNewImage({...newImage, cloudUrl: e.target.value})}
              placeholder="https://drive.google.com/uc?export=view&id=..."
            />
          </div>
          
          <button type="submit" className="btn-primary">
            Add Image
          </button>
        </form>
      </div>

      {/* Actions */}
      <div className="actions-section">
        <button onClick={handleSyncImages} className="btn-secondary">
          Sync Cloud Images to Local
        </button>
        <button onClick={fetchImages} className="btn-secondary">
          Refresh List
        </button>
      </div>

      {/* Images List */}
      <div className="images-list">
        <h3>Current Images ({Object.keys(images).length})</h3>
        
        {Object.keys(images).length === 0 ? (
          <p>No images found. Add some images above.</p>
        ) : (
          <div className="images-grid">
            {Object.entries(images).map(([accession, imageInfo]) => (
              <div key={accession} className="image-card">
                <div className="image-preview">
                  {imageInfo.cloudUrl ? (
                    <img 
                      src={imageInfo.cloudUrl} 
                      alt={accession}
                      onError={(e) => {
                        e.target.src = '/images/default-apple.jpg';
                      }}
                    />
                  ) : (
                    <div className="no-image">No Preview</div>
                  )}
                </div>
                
                <div className="image-info">
                  <h4>{accession}</h4>
                  <p><strong>Source:</strong> {imageInfo.source || 'Unknown'}</p>
                  <p><strong>Added:</strong> {new Date(imageInfo.addedAt).toLocaleDateString()}</p>
                  
                  {imageInfo.localPath && (
                    <p><strong>Local:</strong> ✅ Available</p>
                  )}
                  
                  {imageInfo.cloudUrl && (
                    <p><strong>Cloud:</strong> ✅ Available</p>
                  )}
                </div>
                
                <div className="image-actions">
                  <button 
                    onClick={() => handleDeleteImage(accession)}
                    className="btn-danger"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminImageManagement;
