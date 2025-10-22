// test-onedrive.js - Test script to verify OneDrive API setup
require('dotenv').config();
const OneDriveService = require('./onedrive-service');

async function testOneDriveConnection() {
  console.log('🧪 Testing OneDrive API Connection...\n');
  
  // Check environment variables
  console.log('📋 Environment Variables Check:');
  console.log(`✅ CLIENT_ID: ${process.env.ONEDRIVE_CLIENT_ID ? 'Set' : '❌ Missing'}`);
  console.log(`✅ CLIENT_SECRET: ${process.env.ONEDRIVE_CLIENT_SECRET ? 'Set' : '❌ Missing'}`);
  console.log(`✅ TENANT_ID: ${process.env.ONEDRIVE_TENANT_ID ? 'Set' : '❌ Missing'}`);
  console.log(`✅ FOLDER_ID: ${process.env.ONEDRIVE_FOLDER_ID ? 'Set' : '❌ Missing'}\n`);
  
  if (!process.env.ONEDRIVE_CLIENT_ID || !process.env.ONEDRIVE_CLIENT_SECRET) {
    console.log('❌ Missing required environment variables!');
    console.log('Please check your .env file and follow the setup guide.');
    return;
  }
  
  try {
    const oneDriveService = new OneDriveService();
    
    console.log('🔍 Testing API connection...');
    
    // Test getting all images
    const images = await oneDriveService.getAllImages();
    console.log(`📸 Found ${images.length} images in OneDrive folder`);
    
    if (images.length > 0) {
      console.log('\n📋 Sample images found:');
      images.slice(0, 5).forEach((image, index) => {
        console.log(`${index + 1}. ${image.name} (Accession: ${image.accessionNumber})`);
      });
      
      // Test getting a specific image
      const testAccession = images[0].accessionNumber;
      console.log(`\n🔍 Testing image fetch for accession: ${testAccession}`);
      
      const imageUrl = await oneDriveService.getImageUrl(testAccession);
      if (imageUrl) {
        console.log(`✅ Successfully got image URL for ${testAccession}`);
        console.log(`🔗 URL: ${imageUrl.substring(0, 100)}...`);
      } else {
        console.log(`❌ Failed to get image URL for ${testAccession}`);
      }
    } else {
      console.log('⚠️  No images found in the specified folder.');
      console.log('Please check your FOLDER_ID in the .env file.');
    }
    
    console.log('\n🎉 OneDrive API test completed!');
    
  } catch (error) {
    console.error('❌ OneDrive API Error:', error.message);
    
    if (error.message.includes('401')) {
      console.log('\n💡 Troubleshooting:');
      console.log('1. Check your CLIENT_ID and CLIENT_SECRET');
      console.log('2. Make sure you granted the correct permissions');
      console.log('3. Verify your TENANT_ID is correct');
    } else if (error.message.includes('403')) {
      console.log('\n💡 Troubleshooting:');
      console.log('1. Check your API permissions (Files.Read, Files.ReadWrite)');
      console.log('2. Make sure you granted admin consent');
    } else if (error.message.includes('404')) {
      console.log('\n💡 Troubleshooting:');
      console.log('1. Check your FOLDER_ID');
      console.log('2. Make sure the folder exists and is accessible');
    }
  }
}

// Run the test
testOneDriveConnection();
