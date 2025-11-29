import { describe, it, expect, vi } from 'vitest';
import { redisCacheService } from '../core/services/redis-cache';
import { memoryCacheService } from '../core/services/memory-cache';

describe('Cache Services', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Redis Cache Service', () => {
    it('should store and retrieve data', async () => {
      const testData = { id: 1, name: 'Test' };
      await redisCacheService.set('test-key', testData);
      const retrieved = await redisCacheService.get('test-key');
      expect(retrieved).toEqual(testData);
    });

    it('should handle cache expiration', async () => {
      const testData = { id: 1, name: 'Test' };
      await redisCacheService.set('test-key', testData, { ttl: 1 }); // 1 seconde
      
      // Attendre l'expiration
      await new Promise(resolve => setTimeout(resolve, 1100));
      
      const retrieved = await redisCacheService.get('test-key');
      expect(retrieved).toBeNull();
    });
  });

  describe('Memory Cache Service', () => {
    it('should store and retrieve data', async () => {
      const testData = { id: 1, name: 'Test' };
      await memoryCacheService.set('test-key', testData);
      const retrieved = await memoryCacheService.get('test-key');
      expect(retrieved).toEqual(testData);
    });

    it('should handle namespace isolation', async () => {
      const testData1 = { id: 1, name: 'Test 1' };
      const testData2 = { id: 2, name: 'Test 2' };

      await memoryCacheService.set('key', testData1, { namespace: 'ns1' });
      await memoryCacheService.set('key', testData2, { namespace: 'ns2' });

      const retrieved1 = await memoryCacheService.get('key', { namespace: 'ns1' });
      const retrieved2 = await memoryCacheService.get('key', { namespace: 'ns2' });

      expect(retrieved1).toEqual(testData1);
      expect(retrieved2).toEqual(testData2);
    });

    it('should flush namespace correctly', async () => {
      await memoryCacheService.set('key1', 'value1', { namespace: 'ns1' });
      await memoryCacheService.set('key2', 'value2', { namespace: 'ns1' });
      await memoryCacheService.set('key3', 'value3', { namespace: 'ns2' });

      await memoryCacheService.flush('ns1');

      expect(await memoryCacheService.get('key1', { namespace: 'ns1' })).toBeNull();
      expect(await memoryCacheService.get('key2', { namespace: 'ns1' })).toBeNull();
      expect(await memoryCacheService.get('key3', { namespace: 'ns2' })).not.toBeNull();
    });
  });
});