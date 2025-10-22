// image-storage-service.js - Flexible image storage system
const fs = require('fs');
const path = require('path');
const axios = require('axios');

class ImageStorageService {
  constructor() {
    this.storageConfig = {
      // Storage modes: 'local', 'cloud', 'hybrid'
      mode: process.env.IMAGE_STORAGE_MODE || 'hybrid',
      
      // Local storage
      localPath: path.join(__dirname, 'images'),
      
      // Cloud storage (Google Drive)
      cloudFolders: [
        '1b6ZSp8yDZAAu1hiyuLZJaXxoCwf4AtMW',
        '1Xmfy-U07fkf6epsSPnewPSbt22OIwweQ'
      ],
      
      // Image mapping database
      imageMappingFile: path.join(__dirname, 'data', 'image-mapping.json')
    };
    
    this.initializeStorage();
  }

  initializeStorage() {
    // Create directories
    if (!fs.existsSync(this.storageConfig.localPath)) {
      fs.mkdirSync(this.storageConfig.localPath, { recursive: true });
    }
    
    const dataDir = path.dirname(this.storageConfig.imageMappingFile);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    
    // Initialize image mapping file
    if (!fs.existsSync(this.storageConfig.imageMappingFile)) {
      fs.writeFileSync(this.storageConfig.imageMappingFile, JSON.stringify({}, null, 2));
    }
  }

  // Get image URL for accession number
  async getImageUrl(accessionNumber) {
    try {
      const mapping = this.getImageMapping();
      
      if (mapping[accessionNumber]) {
        const imageInfo = mapping[accessionNumber];
        
        switch (this.storageConfig.mode) {
          case 'local':
            return this.getLocalImageUrl(imageInfo);
          case 'cloud':
            return this.getCloudImageUrl(imageInfo);
          case 'hybrid':
            // Try local first, fallback to cloud
            const localUrl = this.getLocalImageUrl(imageInfo);
            if (localUrl && await this.checkImageExists(localUrl)) {
              return localUrl;
            }
            return this.getCloudImageUrl(imageInfo);
          default:
            return null;
        }
      }
      
      return null;
    } catch (error) {
      console.error('Error getting image URL:', error);
      return null;
    }
  }

  // Get local image URL
  getLocalImageUrl(imageInfo) {
    if (imageInfo.localPath) {
      const filename = path.basename(imageInfo.localPath);
      const encodedFilename = encodeURIComponent(filename);
      return `http://localhost:5001/images/${encodedFilename}`;
    }
    return null;
  }

  // Get cloud image URL
  getCloudImageUrl(imageInfo) {
    if (imageInfo.cloudUrl) {
      return imageInfo.cloudUrl;
    }
    return null;
  }

  // Check if image exists
  async checkImageExists(url) {
    try {
      const response = await axios.head(url);
      return response.status === 200;
    } catch (error) {
      return false;
    }
  }

  // Get image mapping from file
  getImageMapping() {
    try {
      const data = fs.readFileSync(this.storageConfig.imageMappingFile, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Error reading image mapping:', error);
      return {};
    }
  }

  // Update image mapping
  updateImageMapping(mapping) {
    try {
      fs.writeFileSync(this.storageConfig.imageMappingFile, JSON.stringify(mapping, null, 2));
      return true;
    } catch (error) {
      console.error('Error updating image mapping:', error);
      return false;
    }
  }

  // Add new image
  async addImage(accessionNumber, imageData) {
    try {
      const mapping = this.getImageMapping();
      
      const imageInfo = {
        accessionNumber,
        addedAt: new Date().toISOString(),
        ...imageData
      };
      
      mapping[accessionNumber] = imageInfo;
      
      // Save locally if provided
      if (imageData.localFile) {
        const localPath = await this.saveImageLocally(imageData.localFile, accessionNumber);
        imageInfo.localPath = localPath;
      }
      
      // Save to cloud if provided
      if (imageData.cloudUrl) {
        imageInfo.cloudUrl = imageData.cloudUrl;
      }
      
      this.updateImageMapping(mapping);
      return true;
    } catch (error) {
      console.error('Error adding image:', error);
      return false;
    }
  }

  // Save image locally
  async saveImageLocally(imageBuffer, accessionNumber) {
    try {
      const filename = `${accessionNumber}.jpg`;
      const filePath = path.join(this.storageConfig.localPath, filename);
      
      fs.writeFileSync(filePath, imageBuffer);
      return filePath;
    } catch (error) {
      console.error('Error saving image locally:', error);
      return null;
    }
  }

  // Update existing image
  async updateImage(accessionNumber, imageData) {
    try {
      const mapping = this.getImageMapping();
      
      if (mapping[accessionNumber]) {
        mapping[accessionNumber] = {
          ...mapping[accessionNumber],
          ...imageData,
          updatedAt: new Date().toISOString()
        };
        
        this.updateImageMapping(mapping);
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Error updating image:', error);
      return false;
    }
  }

  // Delete image
  async deleteImage(accessionNumber) {
    try {
      const mapping = this.getImageMapping();
      
      if (mapping[accessionNumber]) {
        const imageInfo = mapping[accessionNumber];
        
        // Delete local file if exists
        if (imageInfo.localPath && fs.existsSync(imageInfo.localPath)) {
          fs.unlinkSync(imageInfo.localPath);
        }
        
        // Remove from mapping
        delete mapping[accessionNumber];
        this.updateImageMapping(mapping);
        
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Error deleting image:', error);
      return false;
    }
  }

  // Get all images
  getAllImages() {
    return this.getImageMapping();
  }

  // Sync cloud images to local (for hybrid mode)
  async syncCloudToLocal() {
    try {
      console.log('🔄 Syncing cloud images to local storage...');
      
      const mapping = this.getImageMapping();
      let syncedCount = 0;
      
      for (const [accession, imageInfo] of Object.entries(mapping)) {
        if (imageInfo.cloudUrl && !imageInfo.localPath) {
          try {
            const response = await axios.get(imageInfo.cloudUrl, { responseType: 'arraybuffer' });
            const localPath = await this.saveImageLocally(response.data, accession);
            
            if (localPath) {
              imageInfo.localPath = localPath;
              syncedCount++;
            }
          } catch (error) {
            console.error(`Failed to sync ${accession}:`, error.message);
          }
        }
      }
      
      this.updateImageMapping(mapping);
      console.log(`✅ Synced ${syncedCount} images to local storage`);
      
      return syncedCount;
    } catch (error) {
      console.error('Error syncing images:', error);
      return 0;
    }
  }
}

module.exports = ImageStorageService;
