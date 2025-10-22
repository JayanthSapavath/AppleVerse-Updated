// OneDrive Image Service
const axios = require('axios');

class OneDriveService {
  constructor() {
    this.clientId = process.env.ONEDRIVE_CLIENT_ID;
    this.clientSecret = process.env.ONEDRIVE_CLIENT_SECRET;
    this.tenantId = process.env.ONEDRIVE_TENANT_ID;
    this.folderId = process.env.ONEDRIVE_FOLDER_ID;
    this.baseUrl = 'https://graph.microsoft.com/v1.0/me/drive/items';
    this.accessToken = null;
  }

  // Get access token using client credentials flow
  async getAccessToken() {
    if (this.accessToken) {
      return this.accessToken;
    }

    try {
      const tokenUrl = `https://login.microsoftonline.com/${this.tenantId}/oauth2/v2.0/token`;
      
      const response = await axios.post(tokenUrl, {
        client_id: this.clientId,
        client_secret: this.clientSecret,
        scope: 'https://graph.microsoft.com/.default',
        grant_type: 'client_credentials'
      }, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      });

      this.accessToken = response.data.access_token;
      return this.accessToken;
    } catch (error) {
      console.error('Failed to get access token:', error.message);
      throw error;
    }
  }

  // Get image URL for a specific accession number
  async getImageUrl(accessionNumber) {
    try {
      const accessToken = await this.getAccessToken();
      
      // Search for file with accession number in name
      const searchUrl = `${this.baseUrl}/${this.folderId}/children?$filter=name contains '${accessionNumber}'`;
      
      const response = await axios.get(searchUrl, {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.data.value && response.data.value.length > 0) {
        const file = response.data.value[0];
        // Return the download URL
        return file['@microsoft.graph.downloadUrl'];
      }
      
      return null; // No image found
    } catch (error) {
      console.error('OneDrive API Error:', error.message);
      return null;
    }
  }

  // Get all images in the folder
  async getAllImages() {
    try {
      const accessToken = await this.getAccessToken();
      
      const response = await axios.get(`${this.baseUrl}/${this.folderId}/children`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });

      return response.data.value
        .filter(file => file.name.toLowerCase().match(/\.(jpg|jpeg|png|gif|webp)$/))
        .map(file => ({
          name: file.name,
          downloadUrl: file['@microsoft.graph.downloadUrl'],
          accessionNumber: this.extractAccessionFromFilename(file.name)
        }));
    } catch (error) {
      console.error('OneDrive API Error:', error.message);
      return [];
    }
  }

  // Extract accession number from filename (e.g., "MAL0100.jpg" -> "MAL0100")
  extractAccessionFromFilename(filename) {
    return filename.replace(/\.[^/.]+$/, ""); // Remove file extension
  }
}

module.exports = OneDriveService;
