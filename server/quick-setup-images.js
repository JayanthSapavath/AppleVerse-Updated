// quick-setup-images.js - Quick setup for Google Drive images
const ImageStorageService = require('./image-storage-service');

console.log('🍏 AppleVerse Image Setup Helper\n');

console.log('📋 Step-by-Step Instructions:');
console.log('1. Open these Google Drive folders in your browser:');
console.log('   📁 Folder 1: https://drive.google.com/drive/folders/1b6ZSp8yDZAAu1hiyuLZJaXxoCwf4AtMW');
console.log('   📁 Folder 2: https://drive.google.com/drive/folders/1Xmfy-U07fkf6epsSPnewPSbt22OIwweQ\n');

console.log('2. For each .jpg image file:');
console.log('   - Right-click on the image');
console.log('   - Select "Get link" or "Share"');
console.log('   - Copy the URL (it looks like: https://drive.google.com/file/d/FILE_ID/view)');
console.log('   - Extract the FILE_ID part\n');

console.log('3. Replace the placeholder IDs below with your real file IDs:\n');

// Sample mapping with placeholders
const imageMapping = {
  "MAL0100": {
    "accessionNumber": "MAL0100",
    "cloudUrl": "https://drive.google.com/uc?export=view&id=REPLACE_WITH_REAL_FILE_ID_1",
    "addedAt": new Date().toISOString(),
    "source": "google_drive_folder_1"
  },
  "MAL0101": {
    "accessionNumber": "MAL0101", 
    "cloudUrl": "https://drive.google.com/uc?export=view&id=REPLACE_WITH_REAL_FILE_ID_2",
    "addedAt": new Date().toISOString(),
    "source": "google_drive_folder_1"
  },
  "MAL0102": {
    "accessionNumber": "MAL0102",
    "cloudUrl": "https://drive.google.com/uc?export=view&id=REPLACE_WITH_REAL_FILE_ID_3", 
    "addedAt": new Date().toISOString(),
    "source": "google_drive_folder_2"
  }
};

console.log('📝 Current mapping (replace the REPLACE_WITH_REAL_FILE_ID_X parts):');
Object.entries(imageMapping).forEach(([accession, info]) => {
  console.log(`${accession}: ${info.cloudUrl}`);
});

console.log('\n💡 Example:');
console.log('If your Google Drive URL is: https://drive.google.com/file/d/1ABC123DEF456GHI789JKL/view');
console.log('Then use: https://drive.google.com/uc?export=view&id=1ABC123DEF456GHI789JKL\n');

console.log('🔧 After updating the file IDs, run:');
console.log('node update-image-mapping.js\n');

console.log('🧪 Then test with:');
console.log('curl http://localhost:5001/api/images/MAL0100\n');

console.log('🌐 Finally, check your website at:');
console.log('http://localhost:3000\n');

// Show current status
const imageStorage = new ImageStorageService();
const currentMapping = imageStorage.getImageMapping();

console.log('📊 Current Status:');
console.log(`Total images mapped: ${Object.keys(currentMapping).length}`);
console.log('Images with real file IDs: ' + Object.values(currentMapping).filter(img => 
  img.cloudUrl && !img.cloudUrl.includes('REPLACE_WITH_REAL_FILE_ID')).length);
console.log('Images with placeholder IDs: ' + Object.values(currentMapping).filter(img => 
  img.cloudUrl && img.cloudUrl.includes('REPLACE_WITH_REAL_FILE_ID')).length);
