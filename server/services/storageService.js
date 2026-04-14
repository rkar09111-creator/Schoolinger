const fs = require('fs');
const path = require('path');
const AWS = require('aws-sdk');
const multer = require('multer');

// Configure S3 if keys are provided, otherwise fallback to local
const isS3Enabled = process.env.STORAGE_TYPE === 's3';

let upload;

if (isS3Enabled) {
  const s3 = new AWS.S3({
    accessKeyId: process.env.S3_ACCESS_KEY,
    secretAccessKey: process.env.S3_SECRET_KEY,
    region: process.env.S3_REGION
  });

  const multerS3 = require('multer-s3');
  upload = multer({
    storage: multerS3({
      s3: s3,
      bucket: process.env.S3_BUCKET_NAME,
      acl: 'public-read',
      metadata: (req, file, cb) => {
        cb(null, { fieldName: file.fieldname });
      },
      key: (req, file, cb) => {
        cb(null, `uploads/${Date.now().toString()}-${file.originalname}`);
      }
    })
  });
} else {
  // Local storage setup
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      const uploadPath = path.join(__dirname, '../../uploads');
      if (!fs.existsSync(uploadPath)) {
        fs.mkdirSync(uploadPath, { recursive: true });
      }
      cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
      cb(null, `${Date.now()}-${file.originalname}`);
    }
  });
  upload = multer({ storage });
}

const getFileUrl = (filename) => {
  if (isS3Enabled) {
    // S3 logic for pre-signed URL or public URL
    return `https://${process.env.S3_BUCKET_NAME}.s3.${process.env.S3_REGION}.amazonaws.com/uploads/${filename}`;
  }
  return `/uploads/${filename}`;
};

module.exports = { upload, getFileUrl };
