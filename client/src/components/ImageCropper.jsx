import React, { useState, useRef, useEffect } from 'react';
import './ImageCropper.css';

const ImageCropper = ({ 
  src, 
  onCrop, 
  onCancel,
  cropSize = 200,
  showZoom = true,
  showPan = true 
}) => {
  const canvasRef = useRef(null);
  const imageRef = useRef(null);
  const [cropData, setCropData] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (src) {
      const img = new Image();
      img.onload = () => {
        // Calculate initial crop area (center, square)
        const minDimension = Math.min(img.width, img.height);
        const initialSize = Math.min(minDimension, cropSize);
        const initialX = (img.width - initialSize) / 2;
        const initialY = (img.height - initialSize) / 2;

        setCropData({
          x: initialX,
          y: initialY,
          width: initialSize,
          height: initialSize
        });

        // Set initial zoom to fit image
        const scale = Math.min(
          cropSize / img.width,
          cropSize / img.height
        );
        setZoom(scale);
        setPan({ x: 0, y: 0 });
      };
      img.src = src;
    }
  }, [src, cropSize]);

  const handleMouseDown = (e) => {
    if (!showPan) return;
    
    setIsDragging(true);
    setDragStart({
      x: e.clientX - pan.x,
      y: e.clientY - pan.y
    });
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !showPan) return;

    const newPan = {
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    };

    setPan(newPan);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleZoom = (delta) => {
    if (!showZoom) return;
    
    const newZoom = Math.max(0.1, Math.min(5, zoom + delta));
    setZoom(newZoom);
  };

  const handleWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    handleZoom(delta);
  };

  const handleSave = () => {
    if (cropData && src) {
      onCrop(cropData);
    }
  };

  const updateCropArea = (newCropData) => {
    if (newCropData.width > 0 && newCropData.height > 0) {
      setCropData(newCropData);
    }
  };

  const handleCropAreaMouseDown = (e) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const startX = e.clientX - rect.left;
    const startY = e.clientY - rect.top;
    
    const handleMouseMove = (e) => {
      const newX = e.clientX - rect.left;
      const newY = e.clientY - rect.top;
      
      const newWidth = Math.abs(newX - startX);
      const newHeight = Math.abs(newY - startY);
      const size = Math.min(newWidth, newHeight);
      
      const newCropData = {
        x: Math.min(startX, newX),
        y: Math.min(startY, newY),
        width: size,
        height: size
      };
      
      updateCropArea(newCropData);
    };

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  if (!src) return null;

  return (
    <div className="image-cropper">
      <div className="cropper-container">
        <div 
          className="cropper-canvas"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
        >
          <img
            ref={imageRef}
            src={src}
            alt="Crop preview"
            className="cropper-image"
            style={{
              transform: `scale(${zoom}) translate(${pan.x / zoom}px, ${pan.y / zoom}px)`,
              transformOrigin: 'center'
            }}
          />
          
          {cropData && (
            <div
              className="crop-overlay"
              style={{
                left: cropData.x,
                top: cropData.y,
                width: cropData.width,
                height: cropData.height
              }}
              onMouseDown={handleCropAreaMouseDown}
            >
              <div className="crop-border" />
              <div className="crop-handles">
                <div className="crop-handle nw" />
                <div className="crop-handle ne" />
                <div className="crop-handle sw" />
                <div className="crop-handle se" />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="cropper-controls">
        {showZoom && (
          <div className="zoom-controls">
            <button
              type="button"
              className="zoom-btn"
              onClick={() => handleZoom(-0.1)}
              disabled={zoom <= 0.1}
            >
              −
            </button>
            <span className="zoom-level">{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              className="zoom-btn"
              onClick={() => handleZoom(0.1)}
              disabled={zoom >= 5}
            >
              +
            </button>
          </div>
        )}

        <div className="crop-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={handleSave}
            disabled={!cropData}
          >
            Crop & Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageCropper;
