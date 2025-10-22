// add-real-file-ids.js - Add real Google Drive file IDs
const ImageStorageService = require('./image-storage-service');

console.log('🍏 Adding Real Google Drive File IDs\n');

// Add your real file IDs here
const realFileIds = {
  'MAL0100': 'PASTE_YOUR_FILE_ID_HERE_1',
  'MAL0101': 'PASTE_YOUR_FILE_ID_HERE_2', 
  'MAL0102': 'PASTE_YOUR_FILE_ID_HERE_3'
};

console.log('📝 Instructions:');
console.log('1. Get file IDs from your Google Drive folders');
console.log('2. Replace PASTE_YOUR_FILE_ID_HERE_X with real file IDs');
console.log('3. Run: node add-real-file-ids.js\n');

console.log('🔗 Your Google Drive folders:');
console.log('Folder 1: https://drive.google.com/drive/folders/1b6ZSp8yDZAAu1hiyuLZJaXxoCwf4AtMW');
console.log('Folder 2: https://drive.google.com/drive/folders/1Xmfy-U07fkf6epsSPnewPSbt22OIwweQ\n');

// Check if file IDs have been updated
const hasRealIds = Object.values(realFileIds).some(id => !id.includes('PASTE_YOUR_FILE_ID_HERE'));

if (hasRealIds) {
  console.log('✅ Real file IDs detected! Updating system...\n');
  
  const imageStorage = new ImageStorageService();
  const currentMapping = imageStorage.getImageMapping();
  
  // Update the mapping with real file IDs
  Object.entries(realFileIds).forEach(([accession, fileId]) => {
    if (!fileId.includes('PASTE_YOUR_FILE_ID_HERE')) {
      currentMapping[accession].cloudUrl = `https://drive.google.com/uc?export=view&id=${fileId}`;
      console.log(`✅ Updated ${accession}: ${fileId}`);
    }
  });
  
  imageStorage.updateImageMapping(currentMapping);
  
  console.log('\n🧪 Testing image URLs:');
  
  // Test each image
  Object.keys(realFileIds).forEach(async (accession) => {
    const imageUrl = await imageStorage.getImageUrl(accession);
    console.log(`${accession}: ${imageUrl || 'Not found'}`);
  });
  
  console.log('\n🎉 Images updated! Check your website at: http://localhost:3000');
  
} else {
  console.log('⚠️  Please add your real file IDs first!');
  console.log('\n📋 Example:');
  console.log('If your Google Drive URL is: https://drive.google.com/file/d/1ABC123DEF456GHI789JKL/view');
  console.log('Then use: 1ABC123DEF456GHI789JKL');
}
