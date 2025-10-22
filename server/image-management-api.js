// image-management-api.js - API endpoints for image management
const express = require('express');
const multer = require('multer');
const ImageStorageService = require('./image-storage-service');

const router = express.Router();
const imageStorage = new ImageStorageService();

// Configure multer for image uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

// GET /api/images/:accession - Get image URL for accession
router.get('/:accession', async (req, res) => {
  try {
    const { accession } = req.params;
    const imageUrl = await imageStorage.getImageUrl(accession);
    
    if (imageUrl) {
      res.json({ 
        success: true, 
        imageUrl,
        accession 
      });
    } else {
      res.status(404).json({ 
        success: false, 
        error: 'Image not found',
        accession 
      });
    }
  } catch (error) {
    console.error('Error getting image:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Server error' 
    });
  }
});

// POST /api/images - Add new image
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { accessionNumber, cloudUrl } = req.body;
    
    if (!accessionNumber) {
      return res.status(400).json({ 
        success: false, 
        error: 'Accession number is required' 
      });
    }
    
    const imageData = {};
    
    // Handle local file upload
    if (req.file) {
      imageData.localFile = req.file.buffer;
    }
    
    // Handle cloud URL
    if (cloudUrl) {
      imageData.cloudUrl = cloudUrl;
    }
    
    if (!req.file && !cloudUrl) {
      return res.status(400).json({ 
        success: false, 
        error: 'Either image file or cloud URL is required' 
      });
    }
    
    const success = await imageStorage.addImage(accessionNumber, imageData);
    
    if (success) {
      res.json({ 
        success: true, 
        message: 'Image added successfully',
        accessionNumber 
      });
    } else {
      res.status(500).json({ 
        success: false, 
        error: 'Failed to add image' 
      });
    }
  } catch (error) {
    console.error('Error adding image:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Server error' 
    });
  }
});

// PUT /api/images/:accession - Update existing image
router.put('/:accession', upload.single('image'), async (req, res) => {
  try {
    const { accession } = req.params;
    const { cloudUrl } = req.body;
    
    const imageData = {};
    
    // Handle local file upload
    if (req.file) {
      imageData.localFile = req.file.buffer;
    }
    
    // Handle cloud URL
    if (cloudUrl) {
      imageData.cloudUrl = cloudUrl;
    }
    
    const success = await imageStorage.updateImage(accession, imageData);
    
    if (success) {
      res.json({ 
        success: true, 
        message: 'Image updated successfully',
        accession 
      });
    } else {
      res.status(404).json({ 
        success: false, 
        error: 'Image not found' 
      });
    }
  } catch (error) {
    console.error('Error updating image:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Server error' 
    });
  }
});

// DELETE /api/images/:accession - Delete image
router.delete('/:accession', async (req, res) => {
  try {
    const { accession } = req.params;
    const success = await imageStorage.deleteImage(accession);
    
    if (success) {
      res.json({ 
        success: true, 
        message: 'Image deleted successfully',
        accession 
      });
    } else {
      res.status(404).json({ 
        success: false, 
        error: 'Image not found' 
      });
    }
  } catch (error) {
    console.error('Error deleting image:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Server error' 
    });
  }
});

// GET /api/images - Get all images
router.get('/', async (req, res) => {
  try {
    const images = imageStorage.getAllImages();
    res.json({ 
      success: true, 
      images,
      count: Object.keys(images).length 
    });
  } catch (error) {
    console.error('Error getting images:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Server error' 
    });
  }
});

// POST /api/images/sync - Sync cloud images to local
router.post('/sync', async (req, res) => {
  try {
    const syncedCount = await imageStorage.syncCloudToLocal();
    res.json({ 
      success: true, 
      message: `Synced ${syncedCount} images`,
      syncedCount 
    });
  } catch (error) {
    console.error('Error syncing images:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Server error' 
    });
  }
});

module.exports = router;
