import { vi } from 'vitest';

// Mock des services de base de données
export const mockDb = {
  delete: vi.fn().mockResolvedValue(true),
  insert: vi.fn().mockResolvedValue(true),
  select: vi.fn().mockResolvedValue([]),
  update: vi.fn().mockResolvedValue(true),
};

// Mock du service Redis
export const mockRedis = {
  get: vi.fn(),
  set: vi.fn(),
  del: vi.fn(),
  flushall: vi.fn(),
};

// Mock du service cache
export const mockCacheService = {
  get: vi.fn(),
  set: vi.fn(),
  del: vi.fn(),
  flush: vi.fn(),
};

// Mock du service PWA
export const mockServiceWorkerRegistration = {
  installing: null,
  waiting: null,
  active: {
    postMessage: vi.fn(),
  },
};

// Mock du fetch
export const mockFetch = vi.fn().mockResolvedValue({
  ok: true,
  json: () => Promise.resolve({}),
});

if (typeof window !== 'undefined') {
  window.fetch = mockFetch;
}

// Mock des variables d'environnement
process.env.DATABASE_URL = 'postgresql://test:test@localhost:5432/test_db';
process.env.SESSION_SECRET = 'test_secret';
process.env.REDIS_URL = 'redis://localhost:6379';