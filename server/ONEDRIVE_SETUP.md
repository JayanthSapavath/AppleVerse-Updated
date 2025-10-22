# OneDrive API Setup Guide

## 1. Azure Portal Setup (FREE)

### Go to Azure Portal:
1. Visit: https://portal.azure.com
2. Sign in with your Microsoft account
3. Search for "App registrations" in the search bar
4. Click "New registration"

### Create App Registration:
- **Name**: AppleVerse OneDrive Integration
- **Supported account types**: "Accounts in any organizational directory and personal Microsoft accounts"
- **Redirect URI**: 
  - Platform: Web
  - URI: `http://localhost:5001/auth/callback`

### Get Your Credentials:
After creating the app, go to "Overview" and copy:
- **Application (client) ID**
- **Directory (tenant) ID**

### Set up Authentication:
1. Go to "Authentication"
2. Add platform: "Web"
3. Redirect URI: `http://localhost:5001/auth/callback`
4. Check "Access tokens" and "ID tokens"
5. Save

### API Permissions:
1. Go to "API permissions"
2. Click "Add a permission"
3. Select "Microsoft Graph"
4. Choose "Delegated permissions"
5. Add these permissions:
   - `Files.Read`
   - `Files.ReadWrite`
   - `User.Read`
6. Click "Grant admin consent" (if you're the admin)

### Create Client Secret:
1. Go to "Certificates & secrets"
2. Click "New client secret"
3. Description: "AppleVerse Secret"
4. Expires: "24 months" (or your preference)
5. Click "Add"
6. **IMPORTANT**: Copy the "Value" immediately (you won't see it again!)

## 2. Get Your OneDrive Folder ID

### Method 1: From OneDrive Web:
1. Go to your OneDrive folder with apple images
2. Right-click on the folder
3. Select "Share" > "Copy link"
4. The folder ID is in the URL: `https://1drv.ms/f/s!...` or similar

### Method 2: From OneDrive API:
1. Use the Microsoft Graph Explorer: https://developer.microsoft.com/en-us/graph/graph-explorer
2. Sign in and navigate to your folder
3. The folder ID will be in the URL

## 3. Environment Variables

Create a `.env` file in your server directory:

```env
# OneDrive API Credentials
ONEDRIVE_CLIENT_ID=your_application_client_id_here
ONEDRIVE_CLIENT_SECRET=your_client_secret_value_here
ONEDRIVE_TENANT_ID=your_tenant_id_here
ONEDRIVE_REDIRECT_URI=http://localhost:5001/auth/callback
ONEDRIVE_FOLDER_ID=your_folder_id_here

# Existing variables
SENDGRID_API_KEY=your_sendgrid_key
EMAIL_ADMIN=your_admin_email
EMAIL_FROM=your_from_email
```

## 4. Test the Setup

Run this command to test your OneDrive connection:
```bash
cd server
node test-onedrive.js
```
