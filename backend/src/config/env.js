import dotenv from 'dotenv';
dotenv.config();

export const ENV = {
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/unicodeide',
  JWT_SECRET: process.env.JWT_SECRET || 'unicodeide_enterprise_jwt_secret_dev_key_2026_secure',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
  CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:5173',
  STORAGE: {
    PROVIDER: process.env.STORAGE_PROVIDER || 'R2',
    ACCOUNT_ID: process.env.R2_ACCOUNT_ID || '',
    ENDPOINT:
      process.env.R2_ENDPOINT ||
      process.env.S3_ENDPOINT ||
      (process.env.R2_ACCOUNT_ID
        ? `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`
        : ''),
    REGION: process.env.R2_REGION || process.env.S3_REGION || 'auto',
    BUCKET_NAME: process.env.R2_BUCKET_NAME || process.env.S3_BUCKET_NAME || '',
    ACCESS_KEY_ID: process.env.R2_ACCESS_KEY_ID || process.env.S3_ACCESS_KEY_ID || '',
    SECRET_ACCESS_KEY: process.env.R2_SECRET_ACCESS_KEY || process.env.S3_SECRET_ACCESS_KEY || '',
    SIGNED_URL_TTL_SECONDS: parseInt(process.env.SIGNED_URL_TTL_SECONDS, 10) || 300,
    MAX_DOCUMENT_UPLOAD_MB: parseInt(process.env.MAX_DOCUMENT_UPLOAD_MB, 10) || 15,
    MAX_CODE_UPLOAD_MB: parseInt(process.env.MAX_CODE_UPLOAD_MB, 10) || 2,
    MAX_VIDEO_UPLOAD_MB: parseInt(process.env.MAX_VIDEO_UPLOAD_MB, 10) || 250,
  },
};
