import { config } from 'dotenv';
import path from 'path';

// Load environment variables
config();

interface AppConfig {
  // Application
  nodeEnv: string;
  port: number;
  appName: string;
  appVersion: string;
  
  // Security
  jwtSecret: string;
  jwtExpiresIn: string;
  jwtRefreshSecret: string;
  jwtRefreshExpiresIn: string;
  encryptionKey: string;
  bcryptRounds: number;
  sessionSecret: string;
  
  // Rate Limiting
  rateLimitWindowMs: number;
  rateLimitMaxRequests: number;
  
  // File Upload
  maxFileSize: number;
  uploadPath: string;
  
  // Email
  smtp: {
    host: string;
    port: number;
    user: string;
    password: string;
    from: string;
  };
  
  // Logging
  logging: {
    level: string;
    filePath: string;
    maxSize: string;
    maxFiles: string;
  };
  
  // Business Settings
  business: {
    defaultCurrency: string;
    defaultTimezone: string;
    defaultLanguage: string;
  };
  
  // Metal Prices
  metalPrices: {
    apiKey?: string;
    updateInterval: number;
  };
  
  // Backup
  backup: {
    enabled: boolean;
    schedule: string;
    retentionDays: number;
  };
  
  // Development
  debug: {
    sql: boolean;
    redis: boolean;
    swaggerEnabled: boolean;
  };
}

const appConfig: AppConfig = {
  // Application
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '3000'),
  appName: process.env.APP_NAME || 'SilverTouch Retail ERP',
  appVersion: process.env.APP_VERSION || '1.0.0',
  
  // Security
  jwtSecret: process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-this-in-production',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '24h',
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || 'your-super-secret-refresh-key-change-this-in-production',
  jwtRefreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  encryptionKey: process.env.ENCRYPTION_KEY || 'your-32-character-encryption-key-here',
  bcryptRounds: parseInt(process.env.BCRYPT_ROUNDS || '12'),
  sessionSecret: process.env.SESSION_SECRET || 'your-session-secret-key',
  
  // Rate Limiting
  rateLimitWindowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'), // 15 minutes
  rateLimitMaxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'),
  
  // File Upload
  maxFileSize: parseInt(process.env.MAX_FILE_SIZE || '10485760'), // 10MB
  uploadPath: process.env.UPLOAD_PATH || path.join(process.cwd(), 'uploads'),
  
  // Email
  smtp: {
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    user: process.env.SMTP_USER || '',
    password: process.env.SMTP_PASSWORD || '',
    from: process.env.EMAIL_FROM || 'noreply@silvertouch.com',
  },
  
  // Logging
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    filePath: process.env.LOG_FILE_PATH || path.join(process.cwd(), 'logs'),
    maxSize: process.env.LOG_MAX_SIZE || '20m',
    maxFiles: process.env.LOG_MAX_FILES || '14d',
  },
  
  // Business Settings
  business: {
    defaultCurrency: process.env.DEFAULT_CURRENCY || 'SAR',
    defaultTimezone: process.env.DEFAULT_TIMEZONE || 'Asia/Riyadh',
    defaultLanguage: process.env.DEFAULT_LANGUAGE || 'ar',
  },
  
  // Metal Prices
  metalPrices: {
    apiKey: process.env.METAL_PRICE_API_KEY,
    updateInterval: parseInt(process.env.METAL_PRICE_UPDATE_INTERVAL || '300000'), // 5 minutes
  },
  
  // Backup
  backup: {
    enabled: process.env.BACKUP_ENABLED === 'true',
    schedule: process.env.BACKUP_SCHEDULE || '0 2 * * *', // Daily at 2 AM
    retentionDays: parseInt(process.env.BACKUP_RETENTION_DAYS || '30'),
  },
  
  // Development
  debug: {
    sql: process.env.DEBUG_SQL === 'true',
    redis: process.env.DEBUG_REDIS === 'true',
    swaggerEnabled: process.env.SWAGGER_ENABLED !== 'false',
  },
};

// Validation
const validateConfig = (): void => {
  const requiredEnvVars = [
    'JWT_SECRET',
    'JWT_REFRESH_SECRET',
    'ENCRYPTION_KEY',
  ];
  
  const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);
  
  if (missingVars.length > 0) {
    console.error('❌ Missing required environment variables:', missingVars);
    if (appConfig.nodeEnv === 'production') {
      process.exit(1);
    } else {
      console.warn('⚠️ Using default values for development. Please set proper values for production.');
    }
  }
  
  // Validate JWT secrets length
  if (appConfig.jwtSecret.length < 32) {
    console.warn('⚠️ JWT secret should be at least 32 characters long');
  }
  
  if (appConfig.encryptionKey.length !== 32) {
    console.warn('⚠️ Encryption key should be exactly 32 characters long');
  }
};

// Initialize configuration
validateConfig();

// Helper functions
export const isProduction = (): boolean => appConfig.nodeEnv === 'production';
export const isDevelopment = (): boolean => appConfig.nodeEnv === 'development';
export const isTest = (): boolean => appConfig.nodeEnv === 'test';

// Export configuration
export default appConfig;