import Redis from 'ioredis';
import config from '@/config';

const redis = new Redis(config.redis.url);

interface CacheOptions {
  ttl?: number;
}

class CacheService {
  private redis: Redis;
  private defaultTTL: number;

  constructor() {
    this.redis = redis;
    this.defaultTTL = config.redis.ttl;
  }

  async get<T>(key: string): Promise<T | null> {
    try {
      const value = await this.redis.get(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error('Cache get error:', error);
      return null;
    }
  }

  async set<T>(key: string, value: T, options: CacheOptions = {}): Promise<void> {
    try {
      const ttl = options.ttl || this.defaultTTL;
      await this.redis.set(key, JSON.stringify(value), 'EX', ttl);
    } catch (error) {
      console.error('Cache set error:', error);
    }
  }

  async del(key: string): Promise<void> {
    try {
      await this.redis.del(key);
    } catch (error) {
      console.error('Cache del error:', error);
    }
  }

  async clear(): Promise<void> {
    try {
      await this.redis.flushall();
    } catch (error) {
      console.error('Cache clear error:', error);
    }
  }

  // Cache par pattern (par exemple tous les défis d'un mode)
  async getPattern(pattern: string): Promise<Record<string, any>> {
    try {
      const keys = await this.redis.keys(pattern);
      const values = await Promise.all(
        keys.map(async (key) => {
          const value = await this.redis.get(key);
          return { [key]: value ? JSON.parse(value) : null };
        })
      );
      return Object.assign({}, ...values);
    } catch (error) {
      console.error('Cache getPattern error:', error);
      return {};
    }
  }

  // Cache avec expiration automatique et rafraîchissement
  async getOrSet<T>(
    key: string,
    fetchFn: () => Promise<T>,
    options: CacheOptions = {}
  ): Promise<T | null> {
    try {
      const cached = await this.get<T>(key);
      if (cached) return cached;

      const fresh = await fetchFn();
      await this.set(key, fresh, options);
      return fresh;
    } catch (error) {
      console.error('Cache getOrSet error:', error);
      return null;
    }
  }
}

export const cacheService = new CacheService();