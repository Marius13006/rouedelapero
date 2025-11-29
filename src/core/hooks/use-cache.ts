import { useCallback } from 'react';
import { cacheService } from '../services/cache-factory';
import { CacheOptions } from '../types/cache';

export function useCache() {
  const getFromCache = useCallback(async <T>(
    key: string,
    options?: CacheOptions
  ): Promise<T | null> => {
    return cacheService.get<T>(key, options);
  }, []);

  const setInCache = useCallback(async <T>(
    key: string,
    value: T,
    options?: CacheOptions
  ): Promise<void> => {
    return cacheService.set(key, value, options);
  }, []);

  const removeFromCache = useCallback(async (
    key: string,
    options?: CacheOptions
  ): Promise<void> => {
    return cacheService.del(key, options);
  }, []);

  const flushCache = useCallback(async (
    namespace?: string
  ): Promise<void> => {
    return cacheService.flush(namespace);
  }, []);

  return {
    getFromCache,
    setInCache,
    removeFromCache,
    flushCache,
  };
}