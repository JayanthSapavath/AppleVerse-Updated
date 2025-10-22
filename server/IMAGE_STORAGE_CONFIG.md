# AppleVerse Image Storage Configuration

## Storage Modes

### 1. Local Mode (`IMAGE_STORAGE_MODE=local`)
- **Best for**: Development, small datasets, offline use
- **Pros**: Fast access, no internet required, simple setup
- **Cons**: Limited storage, not scalable, manual backups needed

### 2. Cloud Mode (`IMAGE_STORAGE_MODE=cloud`)
- **Best for**: Large datasets, global access, minimal server storage
- **Pros**: Unlimited storage, global CDN, automatic backups
- **Cons**: Requires internet, API costs, slower initial load

### 3. Hybrid Mode (`IMAGE_STORAGE_MODE=hybrid`) - **RECOMMENDED**
- **Best for**: Production, scalability, performance + reliability
- **Pros**: Fast local access, cloud backup, automatic sync, scalable
- **Cons**: More complex setup, requires both local and cloud storage

## Setup Instructions

### Step 1: Choose Your Storage Mode
Add to your `.env` file:
```env
# Choose one of these modes:
IMAGE_STORAGE_MODE=hybrid    # Recommended for production
# IMAGE_STORAGE_MODE=local   # For development only
# IMAGE_STORAGE_MODE=cloud   # For cloud-only setup
```

### Step 2: Configure Google Drive (for Cloud/Hybrid modes)

1. **Make folders public:**
   - Go to your Google Drive folders
   - Right-click → Share → "Anyone with the link can view"

2. **Get file IDs:**
   - Right-click on each image
   - Get link → Copy the file ID from URL
   - Format: `https://drive.google.com/uc?export=view&id=FILE_ID`

3. **Populate image mapping:**
   ```bash
   cd server
   node populate-image-mapping.js
   ```

### Step 3: Test Your Setup
```bash
cd server
node test-image-storage.js
```

## API Endpoints

### Image Management API
- `GET /api/images` - List all images
- `GET /api/images/:accession` - Get image URL for accession
- `POST /api/images` - Add new image (file upload or cloud URL)
- `PUT /api/images/:accession` - Update existing image
- `DELETE /api/images/:accession` - Delete image
- `POST /api/images/sync` - Sync cloud images to local

### Legacy Endpoint (for backward compatibility)
- `GET /apple-image/:accession` - Get image URL

## Admin Interface

Access the image management interface at:
- `/admin/images` - Upload, manage, and sync images

## Future Scalability Features

### Planned Features:
1. **Multiple Cloud Providers**: AWS S3, Azure Blob, Google Cloud Storage
2. **Image Processing**: Automatic resizing, compression, format conversion
3. **CDN Integration**: CloudFlare, AWS CloudFront
4. **Batch Operations**: Bulk upload, bulk sync, bulk delete
5. **Image Analytics**: Usage tracking, performance metrics
6. **Auto-backup**: Scheduled backups to multiple locations

### Migration Path:
1. **Phase 1**: Start with Hybrid mode (current)
2. **Phase 2**: Add image processing and CDN
3. **Phase 3**: Multi-cloud support and analytics
4. **Phase 4**: Advanced features and automation

## Troubleshooting

### Common Issues:
1. **Images not loading**: Check folder permissions and file IDs
2. **Slow performance**: Enable local caching in hybrid mode
3. **Storage full**: Switch to cloud mode or increase local storage
4. **API errors**: Check Google Drive API quotas and permissions

### Performance Tips:
1. Use hybrid mode for best performance
2. Regularly sync cloud images to local cache
3. Compress images before upload
4. Use appropriate image formats (WebP for web, JPEG for photos)
