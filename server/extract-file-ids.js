// extract-file-ids.js - Extract file IDs from Google Drive URLs
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🔍 Google Drive File ID Extractor\n');

function extractFileId(url) {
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
  rl.question('Paste Google Drive URL (or "done" to finish): ', (url) => {
    if (url.toLowerCase() === 'done') {
      console.log('\n✅ Done! Copy the file IDs above to update your mapping.');
      rl.close();
      return;
    }
    
    const fileId = extractFileId(url);
    
    if (fileId) {
      console.log(`📁 File ID: ${fileId}`);
      console.log(`🔗 Direct URL: https://drive.google.com/uc?export=view&id=${fileId}\n`);
    } else {
      console.log('❌ Could not extract file ID. Please check the URL format.\n');
    }
    
    askForUrl();
  });
}

console.log('📋 Instructions:');
console.log('1. Go to your Google Drive folders');
console.log('2. Right-click on each .jpg image');
console.log('3. Select "Get link" or "Share"');
console.log('4. Copy the URL and paste it here');
console.log('5. Repeat for all images');
console.log('6. Type "done" when finished\n');

askForUrl();
