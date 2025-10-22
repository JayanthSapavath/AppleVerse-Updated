// bulk-download-onedrive.js - Script to download all images from OneDrive
const axios = require('axios');
const fs = require('fs');
const path = require('path');
const OneDriveService = require('./onedrive-service');

async function downloadAllImages() {
  const oneDriveService = new OneDriveService();
  
  try {
    console.log('🔄 Fetching all images from OneDrive...');
    const images = await oneDriveService.getAllImages();
    
    console.log(`📸 Found ${images.length} images`);
    
    // Create images directory if it doesn't exist
    const imagesDir = path.join(__dirname, 'images');
    if (!fs.existsSync(imagesDir)) {
      fs.mkdirSync(imagesDir, { recursive: true });
    }
    
    // Download each image
    for (const image of images) {
      try {
        console.log(`⬇️  Downloading ${image.name}...`);
        
        const response = await axios.get(image.downloadUrl, {
          responseType: 'stream'
        });
        
        const filePath = path.join(imagesDir, image.name);
        const writer = fs.createWriteStream(filePath);
        
        response.data.pipe(writer);
        
        await new Promise((resolve, reject) => {
          writer.on('finish', resolve);
          writer.on('error', reject);
        });
        
        console.log(`✅ Downloaded ${image.name}`);
      } catch (error) {
        console.error(`❌ Failed to download ${image.name}:`, error.message);
      }
    }
    
    console.log('🎉 All images downloaded successfully!');
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

// Run the script
downloadAllImages();
