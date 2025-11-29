import { env } from '../config/env';
import { CacheService } from '../types/cache';
import { redisCacheService } from './redis-cache';
import { memoryCacheService } from './memory-cache';

export function createCacheService(): CacheService {
  // En production, utiliser Redis si configuré
  if (env.NODE_ENV === 'production' && env.REDIS_URL) {
    return redisCacheService;
  }

  // En développement ou si Redis n'est pas configuré, utiliser le cache en mémoire
  return memoryCacheService;
}

export const cacheService = createCacheService();