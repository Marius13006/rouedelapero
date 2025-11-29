export interface CacheOptions {
  ttl?: number;  // Time to live in seconds
  namespace?: string;  // Cache namespace pour éviter les collisions
}

export interface CacheService {
  get<T>(key: string, options?: CacheOptions): Promise<T | null>;
  set<T>(key: string, value: T, options?: CacheOptions): Promise<void>;
  del(key: string, options?: CacheOptions): Promise<void>;
  flush(namespace?: string): Promise<void>;
}

export type CacheKey = string | number;

export interface CacheEntry<T> {
  value: T;
  expiresAt?: number;
  namespace?: string;
}