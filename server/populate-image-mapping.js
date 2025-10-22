// populate-image-mapping.js - Populate image mapping with Google Drive URLs
const ImageStorageService = require('./image-storage-service');

// Sample image mapping - you can expand this with your actual Google Drive URLs
const sampleImageMapping = {
  "MAL0100": {
    "accessionNumber": "MAL0100",
    "cloudUrl": "https://drive.google.com/uc?export=view&id=YOUR_FILE_ID_1",
    "addedAt": new Date().toISOString(),
    "source": "google_drive_folder_1"
  },
  "MAL0101": {
    "accessionNumber": "MAL0101", 
    "cloudUrl": "https://drive.google.com/uc?export=view&id=YOUR_FILE_ID_2",
    "addedAt": new Date().toISOString(),
    "source": "google_drive_folder_1"
  },
  "MAL0102": {
    "accessionNumber": "MAL0102",
    "cloudUrl": "https://drive.google.com/uc?export=view&id=YOUR_FILE_ID_3", 
    "addedAt": new Date().toISOString(),
    "source": "google_drive_folder_2"
  }
  // Add more mappings as needed
};

async function populateImageMapping() {
  console.log('🔄 Populating image mapping...');
  
  const imageStorage = new ImageStorageService();
  
  try {
    // Get current mapping
    const currentMapping = imageStorage.getImageMapping();
    
    // Merge with sample mapping
    const updatedMapping = { ...currentMapping, ...sampleImageMapping };
    
    // Update the mapping file
    imageStorage.updateImageMapping(updatedMapping);
    
    console.log('✅ Image mapping populated successfully!');
    console.log(`📊 Total images mapped: ${Object.keys(updatedMapping).length}`);
    
    // Test a few mappings
    console.log('\n🧪 Testing image URLs:');
    for (const accession of Object.keys(sampleImageMapping).slice(0, 3)) {
      const imageUrl = await imageStorage.getImageUrl(accession);
      console.log(`${accession}: ${imageUrl || 'Not found'}`);
    }
    
  } catch (error) {
    console.error('❌ Error populating image mapping:', error);
  }
}

// Instructions for getting Google Drive file IDs
function showInstructions() {
  console.log('\n📋 Instructions for getting Google Drive file IDs:');
  console.log('1. Open your Google Drive folder');
  console.log('2. Right-click on an image file');
  console.log('3. Select "Get link" or "Share"');
  console.log('4. Copy the file ID from the URL');
  console.log('5. Update the sampleImageMapping object with real file IDs');
  console.log('\nExample URL format:');
  console.log('https://drive.google.com/file/d/FILE_ID_HERE/view');
  console.log('Use: https://drive.google.com/uc?export=view&id=FILE_ID_HERE');
}

// Run the population
populateImageMapping().then(() => {
  showInstructions();
}).catch(console.error);
