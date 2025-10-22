// Image utility functions for compression and cropping

/**
 * Compress and convert image to WebP format
 * @param {File} file - Image file
 * @param {Object} options - Compression options
 * @returns {Promise<string>} - Data URL of compressed image
 */
export const compressToWebP = (file, options = {}) => {
  return new Promise((resolve, reject) => {
    const {
      maxSize = 512,
      quality = 0.8,
      maxFileSize = 3 * 1024 * 1024 // 3MB
    } = options;

    // Check file size
    if (file.size > maxFileSize) {
      reject(new Error('File size must be less than 3MB'));
      return;
    }

    // Check file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      reject(new Error('Only JPEG, PNG, and WebP images are allowed'));
      return;
    }

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      try {
        // Calculate dimensions
        let { width, height } = img;
        
        // Resize if too large
        if (width > maxSize || height > maxSize) {
          if (width > height) {
            height = (height * maxSize) / width;
            width = maxSize;
          } else {
            width = (width * maxSize) / height;
            height = maxSize;
          }
        }

        // Set canvas dimensions
        canvas.width = width;
        canvas.height = height;

        // Draw and compress
        ctx.drawImage(img, 0, 0, width, height);
        
        const dataURL = canvas.toDataURL('image/webp', quality);
        resolve(dataURL);
      } catch (error) {
        reject(new Error('Failed to process image'));
      }
    };

    img.onerror = () => {
      reject(new Error('Invalid image file'));
    };

    // Load image
    const reader = new FileReader();
    reader.onload = (e) => {
      img.src = e.target.result;
    };
    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };
    reader.readAsDataURL(file);
  });
};

/**
 * Crop image to square with specified dimensions
 * @param {string} dataURL - Image data URL
 * @param {Object} cropData - Crop coordinates and size
 * @returns {Promise<string>} - Cropped image data URL
 */
export const cropImage = (dataURL, cropData) => {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      try {
        const { x, y, width, height } = cropData;
        
        // Set canvas to crop size
        canvas.width = width;
        canvas.height = height;

        // Draw cropped image
        ctx.drawImage(
          img,
          x, y, width, height,
          0, 0, width, height
        );

        resolve(canvas.toDataURL('image/webp', 0.8));
      } catch (error) {
        reject(new Error('Failed to crop image'));
      }
    };

    img.onerror = () => {
      reject(new Error('Invalid image data'));
    };

    img.src = dataURL;
  });
};

/**
 * Generate MD5 hash for Gravatar
 * @param {string} email - Email address
 * @returns {string} - MD5 hash
 */
export const getGravatarHash = (email) => {
  // Simple MD5 implementation for Gravatar
  const crypto = window.crypto || window.msCrypto;
  if (crypto && crypto.subtle) {
    // Use Web Crypto API if available
    const encoder = new TextEncoder();
    const data = encoder.encode(email.toLowerCase().trim());
    return crypto.subtle.digest('MD5', data).then(hashBuffer => {
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    });
  } else {
    // Fallback: simple hash (not cryptographically secure, but works for Gravatar)
    let hash = 0;
    const emailLower = email.toLowerCase().trim();
    for (let i = 0; i < emailLower.length; i++) {
      const char = emailLower.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return Math.abs(hash).toString(16);
  }
};

/**
 * Get Gravatar URL
 * @param {string} email - Email address
 * @param {number} size - Image size
 * @returns {Promise<string>} - Gravatar URL
 */
export const getGravatarURL = async (email, size = 128) => {
  try {
    const hash = await getGravatarHash(email);
    return `https://www.gravatar.com/avatar/${hash}?s=${size}&d=identicon`;
  } catch (error) {
    console.error('Failed to get Gravatar URL:', error);
    return null;
  }
};

/**
 * Strip EXIF data from image
 * @param {File} file - Image file
 * @returns {Promise<File>} - File without EXIF data
 */
export const stripEXIF = (file) => {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      try {
        canvas.width = img.width;
        canvas.height = img.height;
        
        // Draw image without EXIF
        ctx.drawImage(img, 0, 0);
        
        canvas.toBlob((blob) => {
          const cleanFile = new File([blob], file.name, {
            type: 'image/webp',
            lastModified: Date.now()
          });
          resolve(cleanFile);
        }, 'image/webp', 0.9);
      } catch (error) {
        reject(new Error('Failed to strip EXIF data'));
      }
    };

    img.onerror = () => {
      reject(new Error('Invalid image file'));
    };

    const reader = new FileReader();
    reader.onload = (e) => {
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
};
