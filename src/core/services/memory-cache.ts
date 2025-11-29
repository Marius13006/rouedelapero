import { CacheService, CacheOptions, CacheEntry } from '../types/cache';

export class MemoryCacheService implements CacheService {
  private cache: Map<string, CacheEntry<unknown>> = new Map();
  private readonly defaultTTL = 3600; // 1 heure par défaut

  private buildKey(key: string, namespace?: string): string {
    return namespace ? `${namespace}:${key}` : key;
  }

  private cleanup(): void {
    const now = Date.now();
    for (const [key, entry] of this.cache.entries()) {
      if (entry.expiresAt && entry.expiresAt < now) {
        this.cache.delete(key);
      }
    }
  }

  async get<T>(key: string, options: CacheOptions = {}): Promise<T | null> {
    this.cleanup();
    const fullKey = this.buildKey(key, options.namespace);
    const entry = this.cache.get(fullKey) as CacheEntry<T> | undefined;

    if (!entry) return null;
    if (entry.expiresAt && entry.expiresAt < Date.now()) {
      this.cache.delete(fullKey);
      return null;
    }

    return entry.value;
  }

  async set<T>(key: string, value: T, options: CacheOptions = {}): Promise<void> {
    const fullKey = this.buildKey(key, options.namespace);
    const ttl = options.ttl ?? this.defaultTTL;

    const entry: CacheEntry<T> = {
      value,
      expiresAt: Date.now() + ttl * 1000,
      namespace: options.namespace,
    };

    this.cache.set(fullKey, entry);
  }

  async del(key: string, options: CacheOptions = {}): Promise<void> {
    const fullKey = this.buildKey(key, options.namespace);
    this.cache.delete(fullKey);
  }

  async flush(namespace?: string): Promise<void> {
    if (namespace) {
      const prefix = `${namespace}:`;
      for (const key of this.cache.keys()) {
        if (key.startsWith(prefix)) {
          this.cache.delete(key);
        }
      }
    } else {
      this.cache.clear();
    }
  }
}

export const memoryCacheService = new MemoryCacheService();