const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs').promises;
const sharp = require('sharp');
const crypto = require('crypto');
const uuidv4 = () => crypto.randomUUID();

const router = express.Router();

// Configure multer for file uploads
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    console.log('File upload details:', {
      fieldname: file.fieldname,
      originalname: file.originalname,
      mimetype: file.mimetype,
      size: file.size
    });
    
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      console.log('File type rejected:', file.mimetype);
      cb(new Error('Invalid file type. Only JPEG, PNG, and WebP are allowed.'), false);
    }
  }
});

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '../uploads/profile-pictures');
const ensureUploadsDir = async () => {
  try {
    await fs.access(uploadsDir);
  } catch {
    await fs.mkdir(uploadsDir, { recursive: true });
  }
};

// Initialize uploads directory
ensureUploadsDir();

// Helper function to process and save image
const processAndSaveImage = async (buffer, userId) => {
  const filename = `profile_${userId}_${uuidv4()}.webp`;
  const filepath = path.join(uploadsDir, filename);
  
  try {
    // Process image with sharp - auto-rotate based on EXIF data
    await sharp(buffer)
      .rotate() // This automatically rotates based on EXIF orientation
      .resize(300, 300, {
        fit: 'cover',
        position: 'center'
      })
      .webp({ quality: 85 })
      .toFile(filepath);
    
    return {
      filename,
      filepath,
      url: `/uploads/profile-pictures/${filename}`
    };
  } catch (error) {
    throw new Error('Failed to process image');
  }
};

// Helper function to delete old profile picture
const deleteOldProfilePicture = async (photoURL) => {
  if (!photoURL) return;
  
  try {
    const filename = path.basename(photoURL);
    const filepath = path.join(uploadsDir, filename);
    await fs.unlink(filepath);
  } catch (error) {
    console.log('Old profile picture not found or already deleted');
  }
};

// Upload profile picture
router.post('/upload', upload.single('profilePicture'), async (req, res) => {
  try {
    console.log('Upload request received:', {
      userId: req.body.userId,
      hasFile: !!req.file,
      fileInfo: req.file ? {
        fieldname: req.file.fieldname,
        originalname: req.file.originalname,
        mimetype: req.file.mimetype,
        size: req.file.size
      } : null
    });
    
    const { userId } = req.body;
    
    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }
    
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    
    // Process and save the image
    const result = await processAndSaveImage(req.file.buffer, userId);
    console.log('Image processed successfully:', result);
    
    // Get or create user record
    const User = require('../models/User');
    let user = await User.findOne({ uid: userId });
    console.log('User lookup result:', user ? 'Found existing user' : 'User not found, will create');
    
    if (!user) {
      // Create new user record if it doesn't exist
      user = new User({
        uid: userId,
        email: req.body.email || 'unknown@example.com', // Fallback email
        displayName: req.body.displayName || '',
        photoURL: result.url
      });
      console.log('Creating new user record');
    } else {
      // Update existing user's photoURL
      user.photoURL = result.url;
      console.log('Updating existing user photoURL');
    }
    
    await user.save();
    console.log('User record saved successfully');
    
    res.json({
      success: true,
      photoURL: result.url,
      message: 'Profile picture uploaded successfully'
    });
    
  } catch (error) {
    console.error('Profile picture upload error:', error);
    res.status(500).json({ 
      error: error.message || 'Failed to upload profile picture' 
    });
  }
});

// Delete profile picture
router.delete('/delete', async (req, res) => {
  try {
    const { userId } = req.body;
    
    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }
    
    // Get user's current photoURL
    const User = require('../models/User');
    const user = await User.findOne({ uid: userId });
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Delete the file
    if (user.photoURL) {
      await deleteOldProfilePicture(user.photoURL);
    }
    
    // Update user's photoURL to null
    user.photoURL = null;
    await user.save();
    
    res.json({
      success: true,
      message: 'Profile picture deleted successfully'
    });
    
  } catch (error) {
    console.error('Profile picture delete error:', error);
    res.status(500).json({ 
      error: error.message || 'Failed to delete profile picture' 
    });
  }
});

// Get profile picture info
router.get('/info/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    const User = require('../models/User');
    const user = await User.findOne({ uid: userId });
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({
      photoURL: user.photoURL,
      hasProfilePicture: !!user.photoURL
    });
    
  } catch (error) {
    console.error('Profile picture info error:', error);
    res.status(500).json({ 
      error: error.message || 'Failed to get profile picture info' 
    });
  }
});

module.exports = router;
