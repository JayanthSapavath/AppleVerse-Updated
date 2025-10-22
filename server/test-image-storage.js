// test-image-storage.js - Test the image storage system
const ImageStorageService = require('./image-storage-service');

async function testImageStorage() {
  console.log('🧪 Testing Image Storage System...\n');
  
  const imageStorage = new ImageStorageService();
  
  try {
    // Test 1: Check storage mode
    console.log('📋 Storage Configuration:');
    console.log(`Mode: ${imageStorage.storageConfig.mode}`);
    console.log(`Local Path: ${imageStorage.storageConfig.localPath}`);
    console.log(`Cloud Folders: ${imageStorage.storageConfig.cloudFolders.length} folders\n`);
    
    // Test 2: Get current image mapping
    console.log('📊 Current Image Mapping:');
    const mapping = imageStorage.getImageMapping();
    console.log(`Total images mapped: ${Object.keys(mapping).length}`);
    
    if (Object.keys(mapping).length > 0) {
      console.log('Sample mappings:');
      Object.entries(mapping).slice(0, 3).forEach(([accession, info]) => {
        console.log(`  ${accession}: ${info.cloudUrl ? 'Cloud ✅' : 'Cloud ❌'} ${info.localPath ? 'Local ✅' : 'Local ❌'}`);
      });
    } else {
      console.log('⚠️  No images mapped yet. Run populate-image-mapping.js first.');
    }
    
    // Test 3: Test image URL retrieval
    console.log('\n🔍 Testing Image URL Retrieval:');
    const testAccessions = Object.keys(mapping).slice(0, 3);
    
    if (testAccessions.length > 0) {
      for (const accession of testAccessions) {
        const imageUrl = await imageStorage.getImageUrl(accession);
        console.log(`${accession}: ${imageUrl || 'Not found'}`);
      }
    } else {
      console.log('No test accessions available');
    }
    
    // Test 4: Test adding a new image (mock)
    console.log('\n➕ Testing Add Image:');
    const testImageData = {
      cloudUrl: 'https://drive.google.com/uc?export=view&id=test123',
      source: 'test'
    };
    
    const addSuccess = await imageStorage.addImage('TEST001', testImageData);
    console.log(`Add test image: ${addSuccess ? '✅ Success' : '❌ Failed'}`);
    
    // Test 5: Test getting the added image
    const testUrl = await imageStorage.getImageUrl('TEST001');
    console.log(`Retrieve test image: ${testUrl ? '✅ Success' : '❌ Failed'}`);
    
    // Test 6: Test deleting the test image
    const deleteSuccess = await imageStorage.deleteImage('TEST001');
    console.log(`Delete test image: ${deleteSuccess ? '✅ Success' : '❌ Failed'}`);
    
    console.log('\n🎉 Image Storage System Test Complete!');
    
    // Show recommendations
    console.log('\n💡 Recommendations:');
    if (Object.keys(mapping).length === 0) {
      console.log('1. Run: node populate-image-mapping.js');
      console.log('2. Update the sample mapping with real Google Drive file IDs');
    }
    
    if (imageStorage.storageConfig.mode === 'local') {
      console.log('3. Consider switching to "hybrid" mode for better scalability');
    }
    
    console.log('4. Use the admin interface at /admin/images for easy management');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Run the test
testImageStorage();
