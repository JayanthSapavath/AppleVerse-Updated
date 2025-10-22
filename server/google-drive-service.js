// Google Drive Image Service - Public Folder Access
const axios = require('axios');

class GoogleDriveService {
  constructor() {
    // Your Google Drive folder IDs
    this.folderIds = [
      '1b6ZSp8yDZAAu1hiyuLZJaXxoCwf4AtMW', // First folder
      '1Xmfy-U07fkf6epsSPnewPSbt22OIwweQ'  // Second folder
    ];
  }

  // Get image URL for a specific accession number
  async getImageUrl(accessionNumber) {
    try {
      // Try to find image in both folders
      for (const folderId of this.folderIds) {
        // Use Google Drive's public folder sharing
        const folderUrl = `https://drive.google.com/drive/folders/${folderId}`;
        
        // For now, let's create a direct link pattern
        // This assumes images are named with accession numbers
        const possibleImageUrl = `https://drive.google.com/uc?export=view&id=${this.generateImageId(accessionNumber, folderId)}`;
        
        // Test if the image exists by making a HEAD request
        try {
          const response = await axios.head(possibleImageUrl);
          if (response.status === 200) {
            return possibleImageUrl;
          }
        } catch (error) {
          // Continue to next folder
          continue;
        }
      }
      
      return null; // No image found
    } catch (error) {
      console.error('Google Drive API Error:', error.message);
      return null;
    }
  }

  // Generate a potential image ID based on accession number
  // This is a placeholder - in reality, you'd need to map accession numbers to actual file IDs
  generateImageId(accessionNumber, folderId) {
    // This is a simplified approach - you might need to maintain a mapping
    // of accession numbers to actual Google Drive file IDs
    return `placeholder_${accessionNumber}_${folderId}`;
  }

  // Get all images from both folders (simplified version)
  async getAllImages() {
    try {
      // For now, return a mock list based on your database
      // In a real implementation, you'd query Google Drive API
      const mockImages = [
        { name: 'MAL0100.jpg', accessionNumber: 'MAL0100', downloadUrl: 'https://drive.google.com/uc?export=view&id=placeholder' },
        { name: 'MAL0101.jpg', accessionNumber: 'MAL0101', downloadUrl: 'https://drive.google.com/uc?export=view&id=placeholder' }
      ];
      
      return mockImages;
    } catch (error) {
      console.error('Google Drive API Error:', error.message);
      return [];
    }
  }

  // Extract accession number from filename (e.g., "MAL0100.jpg" -> "MAL0100")
  extractAccessionFromFilename(filename) {
    return filename.replace(/\.[^/.]+$/, ""); // Remove file extension
  }
}

module.exports = GoogleDriveService;
