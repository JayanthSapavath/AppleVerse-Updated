// debug-blinking.js - Debug the blinking issue
const ImageStorageService = require('./image-storage-service');

console.log('🔍 Debugging Blinking Issue\n');

const imageStorage = new ImageStorageService();

console.log('📊 Current Image Mapping:');
const mapping = imageStorage.getImageMapping();
Object.entries(mapping).forEach(([accession, info]) => {
  console.log(`${accession}:`);
  console.log(`  Local: ${info.localPath || 'None'}`);
  console.log(`  Cloud: ${info.cloudUrl || 'None'}`);
  console.log(`  Source: ${info.source || 'Unknown'}`);
});

console.log('\n🧪 Testing Image URLs:');
Object.keys(mapping).forEach(async (accession) => {
  const imageUrl = await imageStorage.getImageUrl(accession);
  console.log(`${accession}: ${imageUrl || 'Not found'}`);
});

console.log('\n🔧 Possible Causes of Blinking:');
console.log('1. Frontend component re-rendering');
console.log('2. API calls failing and retrying');
console.log('3. Image loading errors');
console.log('4. State updates causing re-renders');
console.log('5. useEffect dependency issues');

console.log('\n💡 Solutions Applied:');
console.log('✅ Created StableImage component');
console.log('✅ Added useCallback to prevent re-renders');
console.log('✅ Fixed useEffect dependencies');
console.log('✅ Added proper error handling');
console.log('✅ Added loading states');

console.log('\n🌐 Test your website at: http://localhost:3000');
console.log('📱 The blinking should be fixed now!');
