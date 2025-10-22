// create-default-images.js - Create local default images to stop blinking
const fs = require('fs');
const path = require('path');

console.log('🖼️ Creating Default Images to Stop Blinking\n');

// Create images directory if it doesn't exist
const imagesDir = path.join(__dirname, 'images');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

// Create a simple default apple image using SVG
const defaultAppleSVG = `
<svg width="300" height="200" xmlns="http://www.w3.org/2000/svg">
  <rect width="300" height="200" fill="#f0f0f0" stroke="#ddd" stroke-width="2"/>
  <circle cx="150" cy="100" r="60" fill="#ff6b6b" stroke="#e74c3c" stroke-width="3"/>
  <path d="M 120 80 Q 150 60 180 80" stroke="#2ecc71" stroke-width="4" fill="none"/>
  <text x="150" y="160" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#333">
    Apple Image
  </text>
</svg>`;

// Create default apple image
const defaultImagePath = path.join(imagesDir, 'default-apple.jpg');
fs.writeFileSync(path.join(imagesDir, 'default-apple.svg'), defaultAppleSVG);

console.log('✅ Created default apple image');
console.log(`📁 Location: ${defaultImagePath}`);

// Update image mapping to use local default images
const ImageStorageService = require('./image-storage-service');
const imageStorage = new ImageStorageService();

const defaultImageMapping = {
  'MAL0100': {
    'accessionNumber': 'MAL0100',
    'localPath': path.join(imagesDir, 'default-apple.svg'),
    'cloudUrl': null,
    'addedAt': new Date().toISOString(),
    'source': 'local_default'
  },
  'MAL0101': {
    'accessionNumber': 'MAL0101',
    'localPath': path.join(imagesDir, 'default-apple.svg'),
    'cloudUrl': null,
    'addedAt': new Date().toISOString(),
    'source': 'local_default'
  },
  'MAL0102': {
    'accessionNumber': 'MAL0102',
    'localPath': path.join(imagesDir, 'default-apple.svg'),
    'cloudUrl': null,
    'addedAt': new Date().toISOString(),
    'source': 'local_default'
  }
};

imageStorage.updateImageMapping(defaultImageMapping);

console.log('✅ Updated image mapping with local default images');
console.log('🎉 Blinking should be completely stopped now!');
console.log('');
console.log('🌐 Check your website at: http://localhost:3000');
console.log('📱 You should see default apple images instead of broken icons');
console.log('');
console.log('🔧 To add real Google Drive images later:');
console.log('1. Get your Google Drive file IDs');
console.log('2. Run: node update-with-your-file-ids.js');
console.log('3. Replace default images with real ones');
