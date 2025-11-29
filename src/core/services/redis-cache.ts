import Redis from 'ioredis';
import { env } from '../config/env';
import { CacheService, CacheOptions, CacheEntry } from '../types/cache';

export class RedisCacheService implements CacheService {
  private redis: Redis | null = null;
  private readonly defaultTTL = 3600; // 1 heure par défaut

  constructor() {
    if (env.REDIS_URL) {
      this.redis = new Redis(env.REDIS_URL, {
        retryStrategy: (times) => {
          const delay = Math.min(times * 50, 2000);
          return delay;
        },
        maxRetriesPerRequest: 3,
      });

      this.redis.on('error', (error) => {
        console.error('Redis connection error:', error);
      });

      this.redis.on('connect', () => {
        console.log('✅ Connected to Redis successfully');
      });
    }
  }

  private buildKey(key: string, namespace?: string): string {
    return namespace ? `${namespace}:${key}` : key;
  }

  async get<T>(key: string, options: CacheOptions = {}): Promise<T | null> {
    if (!this.redis) return null;

    const fullKey = this.buildKey(key, options.namespace);
    const data = await this.redis.get(fullKey);

    if (!data) return null;

    try {
      const parsed = JSON.parse(data) as CacheEntry<T>;
      if (parsed.expiresAt && parsed.expiresAt < Date.now()) {
        await this.del(key, options);
        return null;
      }
      return parsed.value;
    } catch {
      return null;
    }
  }

  async set<T>(key: string, value: T, options: CacheOptions = {}): Promise<void> {
    if (!this.redis) return;

    const fullKey = this.buildKey(key, options.namespace);
    const ttl = options.ttl ?? this.defaultTTL;

    const entry: CacheEntry<T> = {
      value,
      expiresAt: Date.now() + ttl * 1000,
      namespace: options.namespace,
    };

    await this.redis.set(fullKey, JSON.stringify(entry), 'EX', ttl);
  }

  async del(key: string, options: CacheOptions = {}): Promise<void> {
    if (!this.redis) return;
    const fullKey = this.buildKey(key, options.namespace);
    await this.redis.del(fullKey);
  }

  async flush(namespace?: string): Promise<void> {
    if (!this.redis) return;

    if (namespace) {
      const pattern = `${namespace}:*`;
      const keys = await this.redis.keys(pattern);
      if (keys.length > 0) {
        await this.redis.del(...keys);
      }
    } else {
      await this.redis.flushdb();
    }
  }

  async close(): Promise<void> {
    if (this.redis) {
      await this.redis.quit();
    }
  }
}

export const redisCacheService = new RedisCacheService();