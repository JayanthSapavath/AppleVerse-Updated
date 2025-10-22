// download-google-drive-images.js - Download images from Google Drive folders
const axios = require('axios');
const fs = require('fs');
const path = require('path');

// Your Google Drive folder IDs
const FOLDER_IDS = [
  '1b6ZSp8yDZAAu1hiyuLZJaXxoCwf4AtMW',
  '1Xmfy-U07fkf6epsSPnewPSbt22OIwweQ'
];

// Create images directory
const IMAGES_DIR = path.join(__dirname, 'images');
if (!fs.existsSync(IMAGES_DIR)) {
  fs.mkdirSync(IMAGES_DIR, { recursive: true });
}

// Function to extract file IDs from Google Drive folder page
async function getFileIdsFromFolder(folderId) {
  try {
    console.log(`🔍 Scanning folder: ${folderId}`);
    
    // Get the folder page HTML
    const folderUrl = `https://drive.google.com/drive/folders/${folderId}`;
    const response = await axios.get(folderUrl);
    
    // Extract file IDs from the HTML (this is a simplified approach)
    const html = response.data;
    const fileIdMatches = html.match(/\["([a-zA-Z0-9_-]{20,})"/g);
    
    if (fileIdMatches) {
      const fileIds = fileIdMatches.map(match => match.replace(/\["([^"]+)"/, '$1'));
      console.log(`📁 Found ${fileIds.length} files in folder ${folderId}`);
      return fileIds;
    }
    
    return [];
  } catch (error) {
    console.error(`❌ Error scanning folder ${folderId}:`, error.message);
    return [];
  }
}

// Function to download an image
async function downloadImage(fileId, filename) {
  try {
    const downloadUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;
    const response = await axios.get(downloadUrl, { responseType: 'stream' });
    
    const filePath = path.join(IMAGES_DIR, filename);
    const writer = fs.createWriteStream(filePath);
    
    response.data.pipe(writer);
    
    return new Promise((resolve, reject) => {
      writer.on('finish', () => {
        console.log(`✅ Downloaded: ${filename}`);
        resolve();
      });
      writer.on('error', reject);
    });
  } catch (error) {
    console.error(`❌ Failed to download ${filename}:`, error.message);
  }
}

// Main function
async function downloadAllImages() {
  console.log('🚀 Starting Google Drive image download...\n');
  
  let totalDownloaded = 0;
  
  for (const folderId of FOLDER_IDS) {
    console.log(`📂 Processing folder: ${folderId}`);
    
    const fileIds = await getFileIdsFromFolder(folderId);
    
    for (let i = 0; i < fileIds.length; i++) {
      const fileId = fileIds[i];
      const filename = `image_${folderId}_${i + 1}.jpg`;
      
      await downloadImage(fileId, filename);
      totalDownloaded++;
      
      // Add a small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }
  
  console.log(`\n🎉 Download complete! Downloaded ${totalDownloaded} images to ${IMAGES_DIR}`);
}

// Run the download
downloadAllImages().catch(console.error);
