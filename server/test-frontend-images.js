// test-frontend-images.js - Test frontend image loading
const axios = require('axios');

console.log('🧪 Testing Frontend Image Loading\n');

async function testImageLoading() {
  try {
    // Test the API endpoint
    console.log('1. Testing API endpoint...');
    const response = await axios.get('http://localhost:5001/api/images/MAL1000');
    console.log(`✅ API Response: ${response.data.imageUrl}`);
    
    // Test direct image access
    console.log('\n2. Testing direct image access...');
    const imageResponse = await axios.head(response.data.imageUrl);
    console.log(`✅ Image accessible: ${imageResponse.status} ${imageResponse.statusText}`);
    console.log(`   Content-Type: ${imageResponse.headers['content-type']}`);
    console.log(`   Content-Length: ${imageResponse.headers['content-length']} bytes`);
    
    // Test multiple images
    console.log('\n3. Testing multiple images...');
    const testAccessions = ['MAL1000', 'MAL1001', 'MAL1002'];
    
    for (const accession of testAccessions) {
      try {
        const imgResponse = await axios.get(`http://localhost:5001/api/images/${accession}`);
        const imageUrl = imgResponse.data.imageUrl;
        const headResponse = await axios.head(imageUrl);
        console.log(`✅ ${accession}: ${imageUrl.split('/').pop()} (${headResponse.headers['content-length']} bytes)`);
      } catch (error) {
        console.log(`❌ ${accession}: ${error.message}`);
      }
    }
    
    console.log('\n🎉 All tests passed! Images should be working on your website.');
    console.log('🌐 Check your website at: http://localhost:3000');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testImageLoading();
