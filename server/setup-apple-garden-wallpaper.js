// setup-apple-garden-wallpaper.js - Setup for apple garden wallpaper
const fs = require('fs');
const path = require('path');

console.log('🍏 Setting up Apple Garden Wallpaper for Homepage\n');

// Check current images
const imagesDir = path.join(__dirname, 'images');
const gardenKeywords = ['garden', 'orchard', 'field', 'trees', 'landscape', 'farm', 'apple', 'hero', 'wallpaper', 'background'];

console.log('🔍 Checking for existing garden/orchard images...');

try {
  const files = fs.readdirSync(imagesDir);
  const gardenImages = files.filter(file => {
    const lowerFile = file.toLowerCase();
    return lowerFile.match(/\.(jpg|jpeg|png|webp)$/) && 
           gardenKeywords.some(keyword => lowerFile.includes(keyword));
  });

  if (gardenImages.length > 0) {
    console.log('✅ Found potential garden images:');
    gardenImages.forEach(img => console.log(`   📸 ${img}`));
  } else {
    console.log('📸 No garden/orchard images found yet.');
  }
} catch (error) {
  console.log('❌ Could not check images directory');
}

console.log('\n📋 To add your apple garden wallpaper:');
console.log('');
console.log('1. 📁 Copy your apple garden image to server/images/');
console.log('   Example: cp /path/to/apple-garden.jpg server/images/apple-garden-wallpaper.jpg');
console.log('');
console.log('2. 🎨 Recommended image specifications:');
console.log('   - Resolution: 1920x1080 or higher (Full HD+)');
console.log('   - Orientation: Landscape (wider than tall)');
console.log('   - Content: Beautiful apple garden/orchard scene');
console.log('   - Quality: High resolution for crisp display');
console.log('   - Contrast: Good contrast for text overlay');
console.log('');
console.log('3. 💡 Suggested filenames:');
console.log('   - apple-garden-wallpaper.jpg');
console.log('   - orchard-background.jpg');
console.log('   - apple-garden-hero.jpg');
console.log('   - garden-landscape.png');
console.log('   - hero-orchard.jpg');
console.log('');
console.log('4. 🎯 Perfect garden wallpaper should include:');
console.log('   - Rows of apple trees');
console.log('   - Green grass or soil between trees');
console.log('   - Natural lighting (golden hour is ideal)');
console.log('   - Clear sky or tree canopy');
console.log('   - Sense of depth and perspective');
console.log('');
console.log('5. 🔄 The homepage will automatically detect and use your image!');
console.log('   - Dark overlay for text readability');
console.log('   - Responsive design for all devices');
console.log('   - Beautiful parallax-like effect');
console.log('');
console.log('🎨 Current setup includes:');
console.log('   ✅ Automatic image detection');
console.log('   ✅ Beautiful fallback gradient');
console.log('   ✅ Dark overlay for text');
console.log('   ✅ Responsive design');
console.log('   ✅ Apple-themed pattern overlay');
console.log('');
console.log('🌐 Check your homepage at: http://localhost:3000');
console.log('📱 The wallpaper will look stunning on all devices!');
