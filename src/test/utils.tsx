import { vi } from 'vitest';
import { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider as JotaiProvider } from 'jotai';

// Client React Query pour les tests
export const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

// Wrapper pour les tests de hooks et composants
export function wrapper({ children }: { children: ReactNode }) {
  const testQueryClient = createTestQueryClient();
  
  return (
    <JotaiProvider>
      <QueryClientProvider client={testQueryClient}>
        {children}
      </QueryClientProvider>
    </JotaiProvider>
  );
}

// Mock du service cache pour les tests
export const mockCacheService = {
  get: vi.fn(),
  set: vi.fn(),
  del: vi.fn(),
  flush: vi.fn(),
};

// Mock du service PWA pour les tests
export const mockServiceWorkerRegistration = {
  installing: null,
  waiting: null,
  active: {
    postMessage: vi.fn(),
  },
};

// Helper pour simuler les changements de connexion
export function toggleOnlineStatus(online: boolean) {
  Object.defineProperty(navigator, 'onLine', { value: online, writable: true });
  window.dispatchEvent(new Event(online ? 'online' : 'offline'));
}

// Helper pour attendre que les promesses soient résolues
export const flushPromises = () => new Promise(resolve => setTimeout(resolve, 0));