// add-hero-image.js - Script to add hero image to homepage
const fs = require('fs');
const path = require('path');

console.log('🍏 Adding Hero Image to Homepage\n');

// Instructions for adding a hero image
console.log('📋 To add a hero image like the beautiful apple orchard:');
console.log('');
console.log('1. 📁 Copy your hero image to the server/images folder');
console.log('   Example: cp /path/to/your/orchard-image.jpg server/images/hero-orchard.jpg');
console.log('');
console.log('2. 🔧 The CSS will automatically detect and use the image');
console.log('   Supported formats: .jpg, .jpeg, .png, .webp');
console.log('');
console.log('3. 🎨 Image will be used as background with overlay');
console.log('   - Dark overlay for text readability');
console.log('   - Responsive design for all devices');
console.log('   - Apple pattern overlay for texture');
console.log('');

// Check if hero image already exists
const imagesDir = path.join(__dirname, 'images');
const heroImageExtensions = ['.jpg', '.jpeg', '.png', '.webp'];
const heroImagePrefixes = ['hero', 'orchard', 'background', 'landscape'];

let heroImageFound = false;

try {
  const files = fs.readdirSync(imagesDir);
  const heroImages = files.filter(file => {
    const lowerFile = file.toLowerCase();
    return heroImageExtensions.some(ext => lowerFile.endsWith(ext)) &&
           heroImagePrefixes.some(prefix => lowerFile.includes(prefix));
  });

  if (heroImages.length > 0) {
    console.log('✅ Found existing hero images:');
    heroImages.forEach(img => console.log(`   📸 ${img}`));
    heroImageFound = true;
  }
} catch (error) {
  console.log('❌ Could not check images directory');
}

if (!heroImageFound) {
  console.log('📸 No hero images found yet.');
  console.log('');
  console.log('💡 Suggested image names:');
  console.log('   - hero-orchard.jpg');
  console.log('   - apple-orchard-background.png');
  console.log('   - orchard-landscape.webp');
  console.log('');
  console.log('🌅 Image should be:');
  console.log('   - High resolution (1920x1080 or larger)');
  console.log('   - Landscape orientation');
  console.log('   - Beautiful apple orchard or farm scene');
  console.log('   - Good contrast for text overlay');
}

console.log('');
console.log('🎨 Current hero section uses a beautiful gradient background');
console.log('   with apple-themed colors and pattern overlay.');
console.log('');
console.log('🔄 Refresh your browser to see the updated design!');
