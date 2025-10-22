// get-google-drive-ids.js - Helper script to get Google Drive file IDs
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🔍 Google Drive File ID Extractor\n');
console.log('This script helps you extract file IDs from Google Drive URLs.\n');

function extractFileId(url) {
  // Handle different Google Drive URL formats
  const patterns = [
    /\/file\/d\/([a-zA-Z0-9_-]+)\//,  // Standard file URL
    /id=([a-zA-Z0-9_-]+)/,            // Direct ID parameter
    /\/d\/([a-zA-Z0-9_-]+)\//         // Short format
  ];
  
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) {
      return match[1];
    }
  }
  
  return null;
}

function askForUrl() {
  rl.question('Enter Google Drive URL (or "done" to finish): ', (url) => {
    if (url.toLowerCase() === 'done') {
      console.log('\n✅ Done! Copy the file IDs above to your image mapping.');
      rl.close();
      return;
    }
    
    const fileId = extractFileId(url);
    
    if (fileId) {
      console.log(`📁 File ID: ${fileId}`);
      console.log(`🔗 Direct URL: https://drive.google.com/uc?export=view&id=${fileId}\n`);
    } else {
      console.log('❌ Could not extract file ID from URL. Please check the format.\n');
    }
    
    askForUrl();
  });
}

console.log('📋 Instructions:');
console.log('1. Go to your Google Drive folder');
console.log('2. Right-click on an image file');
console.log('3. Select "Get link" or "Share"');
console.log('4. Copy the URL and paste it here');
console.log('5. Repeat for all your images');
console.log('6. Type "done" when finished\n');

console.log('📝 Example URLs:');
console.log('https://drive.google.com/file/d/1ABC123DEF456GHI789JKL/view');
console.log('https://drive.google.com/open?id=1ABC123DEF456GHI789JKL');
console.log('https://drive.google.com/drive/folders/1ABC123DEF456GHI789JKL\n');

askForUrl();
