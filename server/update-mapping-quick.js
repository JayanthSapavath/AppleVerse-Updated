// update-mapping-quick.js - Quick update for image mapping
const ImageStorageService = require('./image-storage-service');

console.log('🍏 Quick Image Mapping Update\n');

// Replace these with your actual file IDs
const fileIds = {
  'MAL0100': '1ABC123DEF456GHI789JKL', // Sample ID - replace with real one
  'MAL0101': '1XYZ789ABC123DEF456GHI', // Sample ID - replace with real one
  'MAL0102': '1QWE456RTY789UIO123ASD'  // Sample ID - replace with real one
};

console.log('📝 Current file IDs to replace:');
Object.entries(fileIds).forEach(([accession, fileId]) => {
  console.log(`${accession}: ${fileId}`);
});

console.log('\n🔧 Instructions:');
console.log('1. Edit this file (update-mapping-quick.js)');
console.log('2. Replace REPLACE_WITH_REAL_FILE_ID_X with actual file IDs');
console.log('3. Run: node update-mapping-quick.js');
console.log('4. Test: curl http://localhost:5001/api/images/MAL0100\n');

// Check if file IDs have been updated
const hasRealIds = Object.values(fileIds).some(id => !id.includes('REPLACE_WITH_REAL_FILE_ID'));

if (hasRealIds) {
  console.log('✅ File IDs detected! Updating mapping...\n');
  
  const imageStorage = new ImageStorageService();
  const currentMapping = imageStorage.getImageMapping();
  
  // Update the mapping
  Object.entries(fileIds).forEach(([accession, fileId]) => {
    if (!fileId.includes('REPLACE_WITH_REAL_FILE_ID')) {
      currentMapping[accession].cloudUrl = `https://drive.google.com/uc?export=view&id=${fileId}`;
      console.log(`✅ Updated ${accession}: ${fileId}`);
    }
  });
  
  imageStorage.updateImageMapping(currentMapping);
  
  console.log('\n🎉 Mapping updated! Testing...\n');
  
  // Test the URLs
  Object.keys(fileIds).forEach(async (accession) => {
    const imageUrl = await imageStorage.getImageUrl(accession);
    console.log(`${accession}: ${imageUrl || 'Not found'}`);
  });
  
  console.log('\n🌐 Check your website at: http://localhost:3000');
  
} else {
  console.log('⚠️  Please update the file IDs first!');
}
