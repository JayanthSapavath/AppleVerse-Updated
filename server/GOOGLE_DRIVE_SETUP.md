# Google Drive API Setup Guide

## 1. Google Cloud Console Setup (FREE)

### Go to Google Cloud Console:
1. Visit: https://console.cloud.google.com
2. Sign in with your Google account
3. Create a new project or select an existing one

### Enable Google Drive API:
1. Go to "APIs & Services" > "Library"
2. Search for "Google Drive API"
3. Click on it and press "Enable"

### Create API Key:
1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "API Key"
3. Copy the API key
4. (Optional) Restrict the API key to Google Drive API for security

## 2. Make Your Folders Public

### Method 1: Share Folder Publicly
1. Go to your Google Drive folder: https://drive.google.com/drive/folders/1b6ZSp8yDZAAu1hiyuLZJaXxoCwf4AtMW
2. Right-click on the folder
3. Select "Share"
4. Change permissions to "Anyone with the link can view"
5. Copy the link

### Method 2: Get Folder ID from URL
Your folder IDs are already in the URLs:
- Folder 1: `1b6ZSp8yDZAAu1hiyuLZJaXxoCwf4AtMW`
- Folder 2: `1Xmfy-U07fkf6epsSPnewPSbt22OIwweQ`

## 3. Environment Variables

Add this to your `.env` file in the server directory:

```env
# Google Drive API Configuration
GOOGLE_DRIVE_API_KEY=your_api_key_here

# Existing Email Configuration
SENDGRID_API_KEY=your_sendgrid_key
EMAIL_ADMIN=your_admin_email
EMAIL_FROM=your_from_email
```

## 4. Test Your Setup

Run this command to test your Google Drive connection:
```bash
cd server
node test-google-drive.js
```

## 5. Image Naming Convention

Make sure your images are named with the accession number:
- `MAL0100.jpg`
- `MAL0101.png`
- `MAL0102.jpeg`

The system will automatically extract the accession number from the filename.

## Troubleshooting

### Common Issues:
1. **403 Forbidden**: Check API key and folder permissions
2. **404 Not Found**: Verify folder IDs are correct
3. **No images found**: Make sure folders are publicly accessible

### Quick Test:
Visit these URLs in your browser to verify folder access:
- https://drive.google.com/drive/folders/1b6ZSp8yDZAAu1hiyuLZJaXxoCwf4AtMW
- https://drive.google.com/drive/folders/1Xmfy-U07fkf6epsSPnewPSbt22OIwweQ
