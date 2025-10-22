# AppleVerse - Installation & Configuration Report

## 📋 Project Overview

**Project Name:** AppleVerse  
**Version:** 1.0.0  
**Description:** A comprehensive web application for managing and exploring apple varieties with machine learning recommendations  
**Date:** January 2025  
**Author:** AppleVerse Development Team  

---

## 🏗️ System Architecture

### Technology Stack

| Component | Technology | Version |
|-----------|------------|---------|
| **Frontend** | React.js | 18.x |
| **Backend** | Node.js | 16.x+ |
| **Database** | MongoDB | 5.x+ |
| **Machine Learning** | Python/Flask | 3.8+ |
| **Server Framework** | Express.js | 4.x |
| **Styling** | CSS3 | - |
| **Authentication** | bcrypt | 5.x |

### Architecture Diagram

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Client  │    │  Node.js Server │    │   MongoDB DB    │
│   (Port 3000)   │◄──►│   (Port 5001)   │◄──►│   (Port 27017)  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │
         │                       ▼
         │              ┌─────────────────┐
         │              │ Python ML Service│
         │              │   (Port 5002)   │
         │              └─────────────────┘
         │
         ▼
┌─────────────────┐
│   Image Storage │
│   (Local/Cloud) │
└─────────────────┘
```

---

## 📦 Installation Requirements

### System Requirements

**Minimum System Specifications:**
- **OS:** macOS 10.15+, Windows 10+, or Linux Ubuntu 18.04+
- **RAM:** 4GB minimum (8GB recommended)
- **Storage:** 2GB free space
- **Network:** Internet connection for package downloads

### Software Dependencies

**Required Software:**
1. **Node.js** (v16.x or higher)
   ```bash
   # Check version
   node --version
   npm --version
   ```

2. **MongoDB** (v5.x or higher)
   ```bash
   # Check version
   mongod --version
   mongo --version
   ```

3. **Python** (v3.8 or higher)
   ```bash
   # Check version
   python3 --version
   pip3 --version
   ```

---

## 🚀 Installation Steps

### Step 1: Clone Repository

```bash
# Clone the project
git clone https://github.com/yourusername/AppleVerse.git
cd AppleVerse
```

### Step 2: Install Root Dependencies

```bash
# Install root package dependencies
npm install
```

### Step 3: Install Client Dependencies

```bash
# Navigate to client directory
cd client
npm install

# Return to root
cd ..
```

### Step 4: Install Server Dependencies

```bash
# Navigate to server directory
cd server
npm install

# Return to root
cd ..
```

### Step 5: Install ML Service Dependencies

```bash
# Navigate to ML service directory
cd server/ml_service
pip3 install -r requirements.txt

# Return to root
cd ../..
```

---

## ⚙️ Configuration Setup

### Step 1: Environment Variables

**Create `.env` file in server directory:**

```bash
# Navigate to server directory
cd server

# Create .env file
touch .env
```

**Add the following configuration to `.env`:**

```env
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/appleverse
MONGODB_USERS_URI=mongodb://localhost:27017/appleverse_users

# Email Configuration (SendGrid)
SENDGRID_API_KEY=your_sendgrid_api_key_here
EMAIL_ADMIN=admin@appleverse.com
EMAIL_FROM=noreply@appleverse.com

# Server Configuration
PORT=5001
NODE_ENV=development

# Image Storage Configuration
IMAGE_STORAGE_MODE=hybrid

# Google Drive Configuration (Optional)
GOOGLE_DRIVE_API_KEY=your_google_drive_api_key_here
```

### Step 2: Database Setup

**Start MongoDB service:**

```bash
# Start MongoDB (macOS with Homebrew)
brew services start mongodb-community

# Start MongoDB (Linux)
sudo systemctl start mongod

# Start MongoDB (Windows)
net start MongoDB
```

**Verify MongoDB connection:**

```bash
# Connect to MongoDB
mongo
# or for newer versions
mongosh
```

### Step 3: Import Sample Data

```bash
# Navigate to server directory
cd server

# Run data import script
node scripts/import_excel.js
```

### Step 4: Create Admin User

```bash
# Create default admin user
node scripts/create_admin.js
```

---

## 🔧 Service Configuration

### Backend Server Configuration

**File:** `server/server.js`

```javascript
// Server Configuration
const PORT = process.env.PORT || 5001;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/appleverse';

// CORS Configuration
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

// Static File Serving
app.use('/images', express.static(path.join(__dirname, 'images')));
```

### Frontend Configuration

**File:** `client/package.json`

```json
{
  "name": "client",
  "version": "0.1.0",
  "private": true,
  "proxy": "http://localhost:5001",
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.8.0",
    "axios": "^1.3.0"
  }
}
```

### ML Service Configuration

**File:** `server/ml_service/recommendation_service.py`

```python
# Flask Configuration
app = Flask(__name__)
app.config['DEBUG'] = True

# Model Configuration
VECTORIZER = TfidfVectorizer(stop_words="english")
KNN_MODEL = NearestNeighbors(n_neighbors=8, metric="cosine")

# API Endpoints
@app.route('/recommend', methods=['POST'])
def get_recommendations():
    # ML recommendation logic
    pass
```

---

## 🗄️ Database Schema

### MongoDB Collections

#### 1. Apples Collection (`appleverse.apples`)

```javascript
{
  "_id": ObjectId,
  "ACCESSION": "MAL0100",
  "CULTIVAR NAME": "Red Delicious",
  "E Origin Country": "United States",
  "E pedigree": "Parent1 x Parent2",
  "E GENUS": "Malus",
  "E SPECIES": "domestica",
  "acno": 100,
  "images": ["image1.jpg", "image2.jpg"],
  "createdAt": Date,
  "updatedAt": Date
}
```

#### 2. Admins Collection (`appleverse_users.admins`)

```javascript
{
  "_id": ObjectId,
  "username": "admin",
  "email": "admin@appleverse.com",
  "password": "hashed_password",
  "role": "super_admin",
  "status": "active",
  "createdAt": Date
}
```

#### 3. Contact Data Collection (`appleverse.contactdata`)

```javascript
{
  "_id": ObjectId,
  "title": "Contact Information",
  "content": "Contact details and information",
  "lastUpdated": Date
}
```

---

## 🖼️ Image Storage Configuration

### Local Storage Setup

**Directory Structure:**
```
server/
├── images/
│   ├── default-apple.jpg
│   ├── apple-garden-wallpaper.jpg
│   ├── Apple_fruit-*.jpg
│   └── ...
└── data/
    └── image-mapping.json
```

**Image Mapping Configuration:**
```json
{
  "MAL0100": {
    "accessionNumber": "MAL0100",
    "localPath": "/path/to/image.jpg",
    "cloudUrl": null,
    "addedAt": "2025-01-09T15:51:27.360Z",
    "source": "local_real_images"
  }
}
```

### Cloud Storage Setup (Optional)

**Google Drive Integration:**
1. Create Google Cloud Project
2. Enable Google Drive API
3. Create Service Account
4. Download credentials JSON
5. Configure environment variables

---

## 🚀 Running the Application

### Development Mode

**Terminal 1 - Start MongoDB:**
```bash
# Start MongoDB service
brew services start mongodb-community
```

**Terminal 2 - Start Backend Server:**
```bash
cd server
npm start
# Server runs on http://localhost:5001
```

**Terminal 3 - Start ML Service:**
```bash
cd server/ml_service
python3 recommendation_service.py
# ML service runs on http://localhost:5002
```

**Terminal 4 - Start Frontend:**
```bash
cd client
npm start
# Frontend runs on http://localhost:3000
```

### Production Mode

**Build Frontend:**
```bash
cd client
npm run build
```

**Start Production Server:**
```bash
cd server
NODE_ENV=production npm start
```

---

## 🔍 Verification & Testing

### 1. Health Checks

**Backend Health:**
```bash
curl http://localhost:5001/api/health
```

**Frontend Health:**
```bash
curl http://localhost:3000
```

**ML Service Health:**
```bash
curl http://localhost:5002/health
```

### 2. Database Verification

```bash
# Connect to MongoDB
mongosh

# Switch to appleverse database
use appleverse

# Check collections
show collections

# Verify apple data
db.apples.countDocuments()
```

### 3. API Testing

**Test Apple Data Endpoint:**
```bash
curl http://localhost:5001/apples
```

**Test Image Endpoint:**
```bash
curl http://localhost:5001/apple-image/MAL0100
```

---

## 🐛 Troubleshooting

### Common Issues

#### 1. Port Already in Use

**Error:** `EADDRINUSE: address already in use :::5001`

**Solution:**
```bash
# Find process using port 5001
lsof -ti:5001

# Kill the process
kill -9 $(lsof -ti:5001)

# Or change port in .env file
PORT=5002
```

#### 2. MongoDB Connection Failed

**Error:** `MongoServerError: connect ECONNREFUSED`

**Solution:**
```bash
# Start MongoDB service
brew services start mongodb-community

# Check MongoDB status
brew services list | grep mongodb
```

#### 3. Frontend Build Errors

**Error:** `Module not found: Can't resolve`

**Solution:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### 4. Image Loading Issues

**Error:** Images not displaying

**Solution:**
```bash
# Check image mapping
cd server
node scripts/check-image-mapping.js

# Rebuild image mapping
node scripts/fix-blinking-with-real-images.js
```

---

## 📊 Performance Optimization

### Database Optimization

```javascript
// Create indexes for better performance
db.apples.createIndex({ "ACCESSION": 1 })
db.apples.createIndex({ "CULTIVAR NAME": 1 })
db.apples.createIndex({ "E Origin Country": 1 })
```

### Frontend Optimization

```javascript
// React.memo for component optimization
const AppleCard = React.memo(({ apple }) => {
  // Component logic
});

// Lazy loading for images
const LazyImage = lazy(() => import('./LazyImage'));
```

### Server Optimization

```javascript
// Enable compression
const compression = require('compression');
app.use(compression());

// Set cache headers
app.use('/images', express.static('images', {
  maxAge: '1d'
}));
```

---

## 🔒 Security Configuration

### Environment Security

```env
# Use strong passwords
ADMIN_PASSWORD=your_strong_password_here

# Enable HTTPS in production
HTTPS_ENABLED=true
SSL_CERT_PATH=/path/to/cert.pem
SSL_KEY_PATH=/path/to/key.pem
```

### API Security

```javascript
// Rate limiting
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Input validation
const Joi = require('joi');
const validateApple = (req, res, next) => {
  const schema = Joi.object({
    ACCESSION: Joi.string().required(),
    'CULTIVAR NAME': Joi.string().required()
  });
  // Validation logic
};
```

---

## 📈 Monitoring & Logging

### Application Monitoring

```javascript
// Winston logger configuration
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```

### Performance Monitoring

```javascript
// Request timing middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.url} - ${res.statusCode} - ${duration}ms`);
  });
  next();
});
```

---

## 📋 Deployment Checklist

### Pre-Deployment

- [ ] All environment variables configured
- [ ] Database backups created
- [ ] SSL certificates installed
- [ ] Performance tests passed
- [ ] Security audit completed
- [ ] Documentation updated

### Production Deployment

```bash
# 1. Build frontend
cd client && npm run build

# 2. Set production environment
export NODE_ENV=production

# 3. Start services with PM2
pm2 start server/server.js --name "appleverse-api"
pm2 start server/ml_service/recommendation_service.py --name "appleverse-ml"

# 4. Setup reverse proxy (Nginx)
sudo systemctl start nginx
```

### Post-Deployment

- [ ] Health checks passing
- [ ] Database connectivity verified
- [ ] Image loading confirmed
- [ ] Admin access tested
- [ ] Performance monitoring active
- [ ] Backup procedures scheduled

---

## 📚 Additional Resources

### Documentation Links

- [React Documentation](https://reactjs.org/docs)
- [Node.js Documentation](https://nodejs.org/docs)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Express.js Documentation](https://expressjs.com)

### Support Contacts

- **Technical Support:** tech@appleverse.com
- **Database Issues:** db@appleverse.com
- **ML Service Issues:** ml@appleverse.com

---

## 📝 Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | Jan 2025 | Initial release with core functionality |
| 1.0.1 | Jan 2025 | Added community features |
| 1.0.2 | Jan 2025 | Image storage optimization |

---

**Report Generated:** January 2025  
**Last Updated:** January 2025  
**Document Version:** 1.0.0
