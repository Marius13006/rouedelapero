import '@testing-library/jest-dom';
import { afterEach, beforeAll } from 'vitest';
import { cleanup } from '@testing-library/react';

// Configuration des mocks globaux
beforeAll(() => {
  // Mock de l'API Fetch
  global.fetch = vi.fn();
  
  // Mock des API de PWA
  global.navigator.serviceWorker = {
    register: vi.fn().mockResolvedValue({}),
    ready: Promise.resolve({
      active: { postMessage: vi.fn() },
    }),
  } as any;

  // Mock IndexedDB pour le cache
  global.indexedDB = {
    open: vi.fn(),
    deleteDatabase: vi.fn(),
  } as any;

  // Mock localStorage
  const localStorageMock = {
    getItem: vi.fn(),
    setItem: vi.fn(),
    clear: vi.fn(),
    removeItem: vi.fn(),
  };
  global.localStorage = localStorageMock;

  // Mock de l'API de connectivité
  Object.defineProperty(global.navigator, 'onLine', {
    writable: true,
    value: true,
  });
});

// Nettoyage après chaque test
afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});