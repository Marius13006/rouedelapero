import { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider as JotaiProvider } from 'jotai';
import { MemoryRouter } from 'react-router-dom';

// Client React Query pour les tests
export const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        cacheTime: 0,
      },
    },
  });

// Wrapper pour les tests
export function TestWrapper({ children }: { children: ReactNode }) {
  const testQueryClient = createTestQueryClient();

  return (
    <JotaiProvider>
      <QueryClientProvider client={testQueryClient}>
        <MemoryRouter>
          {children}
        </MemoryRouter>
      </QueryClientProvider>
    </JotaiProvider>
  );
}

// Helper pour attendre que les promesses soient résolues
export const flushPromises = () => new Promise(resolve => setTimeout(resolve, 0));

// Helper pour simuler les changements de connexion
export const toggleOnlineStatus = (online: boolean) => {
  Object.defineProperty(navigator, 'onLine', { value: online, writable: true });
  window.dispatchEvent(new Event(online ? 'online' : 'offline'));
};