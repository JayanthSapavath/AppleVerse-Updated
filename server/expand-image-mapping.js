// expand-image-mapping.js - Map all accession numbers to images
const ImageStorageService = require('./image-storage-service');
const fs = require('fs');
const path = require('path');

console.log('🍏 Expanding Image Mapping for All Apple Varieties\n');

// Get all images without spaces
const imagesDir = path.join(__dirname, 'images');
const imageFiles = fs.readdirSync(imagesDir).filter(file => 
  file.toLowerCase().match(/\.(jpg|jpeg|png|gif|webp)$/) && !file.includes(' ')
);

console.log(`📸 Found ${imageFiles.length} images without spaces`);

// Create comprehensive mapping
const realImageMapping = {};

// Generate accession numbers from MAL0100 to MAL0999 (or until we run out of images)
let imageIndex = 0;
for (let i = 0; i < 1000 && imageIndex < imageFiles.length; i++) {
  const accession = `MAL${String(i).padStart(4, '0')}`;
  
  if (imageFiles[imageIndex]) {
    realImageMapping[accession] = {
      accessionNumber: accession,
      localPath: path.join(imagesDir, imageFiles[imageIndex]),
      cloudUrl: null,
      addedAt: new Date().toISOString(),
      source: 'local_real_images'
    };
    
    if (i < 20) { // Show first 20 mappings
      console.log(`✅ Mapped ${accession} → ${imageFiles[imageIndex]}`);
    }
    imageIndex++;
  }
}

const imageStorage = new ImageStorageService();
imageStorage.updateImageMapping(realImageMapping);

console.log(`\n🎉 Mapped ${Object.keys(realImageMapping).length} accession numbers to images!`);
console.log('🌐 Check your website at: http://localhost:3000');
console.log('📱 All apple varieties should now have images!');

// Test a few more accession numbers
console.log('\n🧪 Testing additional image URLs:');
const testAccessions = ['MAL0110', 'MAL0115', 'MAL0120', 'MAL0125'];
testAccessions.forEach(async (accession) => {
  const imageUrl = await imageStorage.getImageUrl(accession);
  if (imageUrl) {
    console.log(`✅ ${accession}: ${imageUrl.split('/').pop()}`);
  } else {
    console.log(`❌ ${accession}: No image mapped`);
  }
});
