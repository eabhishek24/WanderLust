const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

// Configure Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
});

// Create storage configuration
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'wanderlust_DEV',
        allowed_formats: ['png', 'jpeg', 'jpg'],
        transformation: [{ width: 500, height: 500, crop: 'limit' }], // Optional: resize images
    },
});

// Test the configuration
const testCloudinaryConnection = async () => {
    try {
        const result = await cloudinary.api.ping();
        console.log('✅ Cloudinary connection successful:', result);
    } catch (error) {
        console.error('❌ Cloudinary connection failed:', error.message);
    }
};

// Test connection on startup
testCloudinaryConnection();

module.exports = {
    cloudinary,
    storage,
};