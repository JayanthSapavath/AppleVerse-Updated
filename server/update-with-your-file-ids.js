// update-with-your-file-ids.js - Simple script to update with your file IDs
const ImageStorageService = require('./image-storage-service');

console.log('🍏 Update AppleVerse with Your Google Drive File IDs\n');

// STEP 1: Replace these with your actual file IDs from Google Drive
const yourFileIds = {
  'MAL0100': 'REPLACE_WITH_YOUR_FILE_ID_1',  // Get this from your Google Drive
  'MAL0101': 'REPLACE_WITH_YOUR_FILE_ID_2',  // Get this from your Google Drive
  'MAL0102': 'REPLACE_WITH_YOUR_FILE_ID_3'   // Get this from your Google Drive
};

console.log('📋 Instructions:');
console.log('1. Open your Google Drive folders:');
console.log('   📁 Folder 1: https://drive.google.com/drive/folders/1b6ZSp8yDZAAu1hiyuLZJaXxoCwf4AtMW');
console.log('   📁 Folder 2: https://drive.google.com/drive/folders/1Xmfy-U07fkf6epsSPnewPSbt22OIwweQ');
console.log('');
console.log('2. For each .jpg image:');
console.log('   - Right-click → "Get link"');
console.log('   - Copy the URL (looks like: https://drive.google.com/file/d/FILE_ID/view)');
console.log('   - Extract the FILE_ID part');
console.log('');
console.log('3. Edit this file and replace REPLACE_WITH_YOUR_FILE_ID_X with real file IDs');
console.log('');
console.log('4. Run: node update-with-your-file-ids.js');
console.log('');
console.log('5. Check your website at: http://localhost:3000\n');

// Check if file IDs have been updated
const hasRealIds = Object.values(yourFileIds).some(id => !id.includes('REPLACE_WITH_YOUR_FILE_ID'));

if (hasRealIds) {
  console.log('✅ Real file IDs detected! Updating AppleVerse...\n');
  
  const imageStorage = new ImageStorageService();
  const currentMapping = imageStorage.getImageMapping();
  
  // Update the mapping with real file IDs
  Object.entries(yourFileIds).forEach(([accession, fileId]) => {
    if (!fileId.includes('REPLACE_WITH_YOUR_FILE_ID')) {
      currentMapping[accession].cloudUrl = `https://drive.google.com/uc?export=view&id=${fileId}`;
      console.log(`✅ Updated ${accession}: ${fileId}`);
    }
  });
  
  imageStorage.updateImageMapping(currentMapping);
  
  console.log('\n🧪 Testing image URLs:');
  
  // Test each image
  Object.keys(yourFileIds).forEach(async (accession) => {
    const imageUrl = await imageStorage.getImageUrl(accession);
    console.log(`${accession}: ${imageUrl || 'Not found'}`);
  });
  
  console.log('\n🎉 SUCCESS! Your images are now connected to Google Drive!');
  console.log('🌐 Check your website at: http://localhost:3000');
  console.log('📱 Your apple images should now load from Google Drive!');
  
} else {
  console.log('⚠️  Please add your real file IDs first!');
  console.log('\n📝 Example:');
  console.log('If your Google Drive URL is: https://drive.google.com/file/d/1ABC123DEF456GHI789JKL/view');
  console.log('Then use: 1ABC123DEF456GHI789JKL');
  console.log('\n🔧 Edit this file and replace the REPLACE_WITH_YOUR_FILE_ID_X parts');
}
