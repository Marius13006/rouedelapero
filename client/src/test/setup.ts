import '@testing-library/jest-dom';
import { vi } from 'vitest';
import { afterEach } from 'vitest';

// Mock de l'API de stockage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  clear: vi.fn(),
  removeItem: vi.fn(),
  length: 0,
  key: vi.fn(),
};

// Mock de l'API IndexedDB
const indexedDBMock = {
  open: vi.fn(),
  deleteDatabase: vi.fn(),
};

// Mock du service worker
const serviceWorkerMock = {
  register: vi.fn().mockResolvedValue({
    installing: null,
    waiting: null,
    active: {
      postMessage: vi.fn(),
    },
  }),
  ready: Promise.resolve({
    active: {
      postMessage: vi.fn(),
    },
  }),
};

// Configuration globale pour les tests
Object.defineProperty(window, 'localStorage', { value: localStorageMock });
Object.defineProperty(window, 'indexedDB', { value: indexedDBMock });
Object.defineProperty(navigator, 'serviceWorker', { value: serviceWorkerMock });
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Nettoyage après chaque test
afterEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
});