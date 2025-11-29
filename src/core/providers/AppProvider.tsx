import { QueryClientProvider } from '@tanstack/react-query';
import { Provider as JotaiProvider } from 'jotai';
import { queryClient } from '../config/query-client';
import { ReactNode, useEffect } from 'react';
import { Toaster } from 'sonner';
import { usePWA } from '../hooks/use-pwa';
import { offlineSyncService } from '../services/offline-sync';

interface AppProviderProps {
  children: ReactNode;
}

function PWAHandler() {
  const { isOnline, needsRefresh, updateServiceWorker } = usePWA();

  useEffect(() => {
    // Initialiser le service de synchronisation hors-ligne
    offlineSyncService.initialize();
  }, []);

  return null;
}

export function AppProvider({ children }: AppProviderProps) {
  return (
    <JotaiProvider>
      <QueryClientProvider client={queryClient}>
        <PWAHandler />
        {children}
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 4000,
            className: 'dark:bg-gray-800 dark:text-white',
          }}
        />
      </QueryClientProvider>
    </JotaiProvider>
  );
}