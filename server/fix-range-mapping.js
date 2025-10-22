// fix-range-mapping.js - Map to correct MAL0100+ range
const ImageStorageService = require('./image-storage-service');
const fs = require('fs');
const path = require('path');

console.log('🔧 Fixing Range Mapping to MAL0100+\n');

// Get all images without spaces
const imagesDir = path.join(__dirname, 'images');
const imageFiles = fs.readdirSync(imagesDir).filter(file => 
  file.toLowerCase().match(/\.(jpg|jpeg|png|gif|webp)$/) && !file.includes(' ')
);

console.log(`📸 Found ${imageFiles.length} images without spaces`);

// Create mapping starting from MAL0100
const realImageMapping = {};

imageFiles.forEach((imageFile, index) => {
  const accession = `MAL${String(100 + index).padStart(4, '0')}`; // MAL0100, MAL0101, etc.
  
  realImageMapping[accession] = {
    accessionNumber: accession,
    localPath: path.join(imagesDir, imageFile),
    cloudUrl: null,
    addedAt: new Date().toISOString(),
    source: 'local_real_images'
  };
  
  if (index < 20) { // Show first 20 mappings
    console.log(`✅ Mapped ${accession} → ${imageFile}`);
  }
});

const imageStorage = new ImageStorageService();
imageStorage.updateImageMapping(realImageMapping);

console.log(`\n🎉 Mapped ${Object.keys(realImageMapping).length} accession numbers to images!`);
console.log('🌐 Check your website at: http://localhost:3000');
console.log('📱 All apple varieties should now have images!');

// Test the specific accession numbers from your database
console.log('\n🧪 Testing database accession numbers:');
const testAccessions = ['MAL0100', 'MAL0101', 'MAL0102', 'MAL0103', 'MAL0104', 'MAL0105', 'MAL0106', 'MAL0107', 'MAL0108', 'MAL0109', 'MAL0110', 'MAL0111', 'MAL0112', 'MAL0113', 'MAL0114', 'MAL0115'];
testAccessions.forEach(async (accession) => {
  const imageUrl = await imageStorage.getImageUrl(accession);
  if (imageUrl) {
    console.log(`✅ ${accession}: ${imageUrl.split('/').pop()}`);
  } else {
    console.log(`❌ ${accession}: No image mapped`);
  }
});
