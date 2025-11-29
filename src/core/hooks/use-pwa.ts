import { useState, useEffect } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { toast } from 'sonner';

interface PWAStatus {
  isOnline: boolean;
  needsRefresh: boolean;
  registerError: Error | null;
  updateServiceWorker: () => Promise<void>;
}

export function usePWA(): PWAStatus {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  
  const {
    needRefresh: [needsRefresh],
    updateServiceWorker,
    registerError,
  } = useRegisterSW({
    onRegistered(registration) {
      if (registration) {
        // Vérifier les mises à jour toutes les heures
        setInterval(() => {
          registration.update().catch(console.error);
        }, 60 * 60 * 1000);
      }
    },
    onRegisterError(error) {
      console.error('Erreur d\'enregistrement du SW:', error);
      toast.error('Erreur d\'installation de l\'application');
    },
    onOfflineReady() {
      toast.success('Application prête pour le mode hors-ligne');
    },
  });

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      toast.success('Connexion rétablie');
    };

    const handleOffline = () => {
      setIsOnline(false);
      toast.error('Connexion perdue - Mode hors-ligne activé');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    if (needsRefresh) {
      toast.info('Nouvelle version disponible', {
        action: {
          label: 'Mettre à jour',
          onClick: () => updateServiceWorker(),
        },
      });
    }
  }, [needsRefresh, updateServiceWorker]);

  return {
    isOnline,
    needsRefresh,
    registerError,
    updateServiceWorker,
  };
}