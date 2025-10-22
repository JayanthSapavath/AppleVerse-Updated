// test-google-drive.js - Test script to verify Google Drive API setup
require('dotenv').config();
const GoogleDriveService = require('./google-drive-service');

async function testGoogleDriveConnection() {
  console.log('🧪 Testing Google Drive API Connection...\n');
  
  // Check environment variables
  console.log('📋 Environment Variables Check:');
  console.log(`✅ GOOGLE_DRIVE_API_KEY: ${process.env.GOOGLE_DRIVE_API_KEY ? 'Set' : '❌ Missing'}\n`);
  
  if (!process.env.GOOGLE_DRIVE_API_KEY) {
    console.log('❌ Missing GOOGLE_DRIVE_API_KEY!');
    console.log('Please get your API key from Google Cloud Console and add it to your .env file.');
    return;
  }
  
  try {
    const googleDriveService = new GoogleDriveService();
    
    console.log('🔍 Testing API connection...');
    
    // Test getting folder contents
    console.log('\n📁 Testing folder access...');
    const folder1Contents = await googleDriveService.getFolderContents('1b6ZSp8yDZAAu1hiyuLZJaXxoCwf4AtMW');
    const folder2Contents = await googleDriveService.getFolderContents('1Xmfy-U07fkf6epsSPnewPSbt22OIwweQ');
    
    console.log(`📸 Folder 1: Found ${folder1Contents.length} files`);
    console.log(`📸 Folder 2: Found ${folder2Contents.length} files`);
    
    // Test getting all images
    const images = await googleDriveService.getAllImages();
    console.log(`📸 Total images found: ${images.length}`);
    
    if (images.length > 0) {
      console.log('\n📋 Sample images found:');
      images.slice(0, 5).forEach((image, index) => {
        console.log(`${index + 1}. ${image.name} (Accession: ${image.accessionNumber})`);
      });
      
      // Test getting a specific image
      const testAccession = images[0].accessionNumber;
      console.log(`\n🔍 Testing image fetch for accession: ${testAccession}`);
      
      const imageUrl = await googleDriveService.getImageUrl(testAccession);
      if (imageUrl) {
        console.log(`✅ Successfully got image URL for ${testAccession}`);
        console.log(`🔗 URL: ${imageUrl}`);
      } else {
        console.log(`❌ Failed to get image URL for ${testAccession}`);
      }
    } else {
      console.log('⚠️  No images found in the specified folders.');
      console.log('Please check your folder IDs and make sure the folders are publicly accessible.');
    }
    
    console.log('\n🎉 Google Drive API test completed!');
    
  } catch (error) {
    console.error('❌ Google Drive API Error:', error.message);
    
    if (error.message.includes('403')) {
      console.log('\n💡 Troubleshooting:');
      console.log('1. Check your API key');
      console.log('2. Make sure the folders are publicly accessible');
      console.log('3. Enable Google Drive API in Google Cloud Console');
    } else if (error.message.includes('404')) {
      console.log('\n💡 Troubleshooting:');
      console.log('1. Check your folder IDs');
      console.log('2. Make sure the folders exist and are accessible');
    }
  }
}

// Run the test
testGoogleDriveConnection();
