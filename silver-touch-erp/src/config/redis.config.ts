import Redis from 'ioredis';
import { config } from 'dotenv';

// Load environment variables
config();

interface RedisConfig {
  host: string;
  port: number;
  password?: string;
  db: number;
  keyPrefix: string;
  retryDelayOnFailover: number;
  maxRetriesPerRequest: number;
  lazyConnect: boolean;
  keepAlive: number;
  family: number;
  connectTimeout: number;
  commandTimeout: number;
}

const redisConfig: RedisConfig = {
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379'),
  password: process.env.REDIS_PASSWORD || undefined,
  db: parseInt(process.env.REDIS_DB || '0'),
  keyPrefix: process.env.REDIS_KEY_PREFIX || 'silvertouch:',
  retryDelayOnFailover: 100,
  maxRetriesPerRequest: 3,
  lazyConnect: true,
  keepAlive: 30000,
  family: 4,
  connectTimeout: 10000,
  commandTimeout: 5000,
};

// Create Redis client
export const redis = new Redis(redisConfig);

// Redis event handlers
redis.on('connect', () => {
  console.log('✅ Redis client connected successfully');
});

redis.on('ready', () => {
  console.log('✅ Redis client ready to receive commands');
});

redis.on('error', (error) => {
  console.error('❌ Redis client error:', error);
});

redis.on('close', () => {
  console.log('⚠️ Redis client connection closed');
});

redis.on('reconnecting', () => {
  console.log('🔄 Redis client reconnecting...');
});

// Cache utility functions
export class CacheManager {
  private static instance: CacheManager;
  private client: Redis;

  private constructor() {
    this.client = redis;
  }

  public static getInstance(): CacheManager {
    if (!CacheManager.instance) {
      CacheManager.instance = new CacheManager();
    }
    return CacheManager.instance;
  }

  // Set cache with expiration
  async set(key: string, value: any, ttl: number = 3600): Promise<void> {
    try {
      const serializedValue = JSON.stringify(value);
      await this.client.setex(key, ttl, serializedValue);
    } catch (error) {
      console.error(`Error setting cache for key ${key}:`, error);
      throw error;
    }
  }

  // Get cache
  async get<T>(key: string): Promise<T | null> {
    try {
      const value = await this.client.get(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error(`Error getting cache for key ${key}:`, error);
      return null;
    }
  }

  // Delete cache
  async del(key: string): Promise<void> {
    try {
      await this.client.del(key);
    } catch (error) {
      console.error(`Error deleting cache for key ${key}:`, error);
      throw error;
    }
  }

  // Delete multiple keys by pattern
  async delPattern(pattern: string): Promise<void> {
    try {
      const keys = await this.client.keys(pattern);
      if (keys.length > 0) {
        await this.client.del(...keys);
      }
    } catch (error) {
      console.error(`Error deleting cache pattern ${pattern}:`, error);
      throw error;
    }
  }

  // Check if key exists
  async exists(key: string): Promise<boolean> {
    try {
      const result = await this.client.exists(key);
      return result === 1;
    } catch (error) {
      console.error(`Error checking existence for key ${key}:`, error);
      return false;
    }
  }

  // Set cache with versioning (for invalidation)
  async setVersioned(key: string, value: any, version: string, ttl: number = 3600): Promise<void> {
    const versionedKey = `${key}:v${version}`;
    await this.set(versionedKey, value, ttl);
    await this.set(`${key}:version`, version, ttl);
  }

  // Get versioned cache
  async getVersioned<T>(key: string): Promise<T | null> {
    try {
      const version = await this.get<string>(`${key}:version`);
      if (!version) return null;
      
      const versionedKey = `${key}:v${version}`;
      return await this.get<T>(versionedKey);
    } catch (error) {
      console.error(`Error getting versioned cache for key ${key}:`, error);
      return null;
    }
  }

  // Increment counter
  async incr(key: string, ttl?: number): Promise<number> {
    try {
      const result = await this.client.incr(key);
      if (ttl && result === 1) {
        await this.client.expire(key, ttl);
      }
      return result;
    } catch (error) {
      console.error(`Error incrementing key ${key}:`, error);
      throw error;
    }
  }

  // Set expiration
  async expire(key: string, ttl: number): Promise<void> {
    try {
      await this.client.expire(key, ttl);
    } catch (error) {
      console.error(`Error setting expiration for key ${key}:`, error);
      throw error;
    }
  }

  // Get TTL
  async ttl(key: string): Promise<number> {
    try {
      return await this.client.ttl(key);
    } catch (error) {
      console.error(`Error getting TTL for key ${key}:`, error);
      return -1;
    }
  }

  // Flush all cache
  async flushAll(): Promise<void> {
    try {
      await this.client.flushall();
    } catch (error) {
      console.error('Error flushing all cache:', error);
      throw error;
    }
  }
}

// Test Redis connection
export const testRedisConnection = async (): Promise<void> => {
  try {
    await redis.ping();
    console.log('✅ Redis connection test successful');
  } catch (error) {
    console.error('❌ Redis connection test failed:', error);
    throw error;
  }
};

// Close Redis connection
export const closeRedisConnection = async (): Promise<void> => {
  try {
    await redis.quit();
    console.log('✅ Redis connection closed successfully');
  } catch (error) {
    console.error('❌ Error closing Redis connection:', error);
    throw error;
  }
};

export { redis, redisConfig };