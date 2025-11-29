import { cacheService } from './cache-factory';
import { z } from 'zod';

// Validation des opérations en attente
const PendingOperationSchema = z.object({
  id: z.string(),
  type: z.enum(['CREATE', 'UPDATE', 'DELETE']),
  endpoint: z.string(),
  payload: z.unknown(),
  timestamp: z.number(),
  retryCount: z.number().default(0),
});

type PendingOperation = z.infer<typeof PendingOperationSchema>;

class OfflineSyncService {
  private readonly QUEUE_KEY = 'offline_operations';
  private readonly MAX_RETRIES = 3;
  private isProcessing = false;

  // Ajouter une opération à la file d'attente
  async enqueueOperation(
    type: PendingOperation['type'],
    endpoint: string,
    payload: unknown
  ): Promise<void> {
    try {
      // Valider l'opération
      const operation = PendingOperationSchema.parse({
        id: crypto.randomUUID(),
        type,
        endpoint,
        payload,
        timestamp: Date.now(),
        retryCount: 0,
      });

      // Récupérer la file d'attente existante
      const queue = await this.getQueue();
      queue.push(operation);

      // Sauvegarder la file mise à jour
      await cacheService.set(this.QUEUE_KEY, queue, {
        namespace: 'sync',
        ttl: 60 * 60 * 24 * 7, // 1 semaine
      });

      // Tenter une synchronisation immédiate si en ligne
      if (navigator.onLine) {
        this.processQueue().catch(console.error);
      }
    } catch (error) {
      console.error('Erreur lors de l\'ajout à la file d\'attente:', error);
      throw error;
    }
  }

  // Récupérer la file d'attente
  private async getQueue(): Promise<PendingOperation[]> {
    const queue = await cacheService.get<PendingOperation[]>(this.QUEUE_KEY, {
      namespace: 'sync',
    });
    return queue || [];
  }

  // Traiter la file d'attente
  private async processQueue(): Promise<void> {
    if (this.isProcessing || !navigator.onLine) return;

    try {
      this.isProcessing = true;
      const queue = await this.getQueue();
      const updatedQueue: PendingOperation[] = [];

      for (const operation of queue) {
        try {
          await this.processOperation(operation);
        } catch (error) {
          if (operation.retryCount < this.MAX_RETRIES) {
            updatedQueue.push({
              ...operation,
              retryCount: operation.retryCount + 1,
            });
          } else {
            // Log l'échec définitif
            console.error('Opération abandonnée après plusieurs tentatives:', operation);
          }
        }
      }

      // Mettre à jour la file d'attente
      if (updatedQueue.length > 0) {
        await cacheService.set(this.QUEUE_KEY, updatedQueue, {
          namespace: 'sync',
          ttl: 60 * 60 * 24 * 7,
        });
      } else {
        await cacheService.del(this.QUEUE_KEY, { namespace: 'sync' });
      }
    } finally {
      this.isProcessing = false;
    }
  }

  // Traiter une opération individuelle
  private async processOperation(operation: PendingOperation): Promise<void> {
    const response = await fetch(operation.endpoint, {
      method: operation.type === 'DELETE' ? 'DELETE' : 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: operation.type !== 'DELETE' ? JSON.stringify(operation.payload) : undefined,
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }
  }

  // Initialiser les écouteurs d'événements
  initialize(): void {
    window.addEventListener('online', () => {
      this.processQueue().catch(console.error);
    });

    // Vérifier périodiquement la file d'attente
    setInterval(() => {
      if (navigator.onLine) {
        this.processQueue().catch(console.error);
      }
    }, 5 * 60 * 1000); // Toutes les 5 minutes
  }
}

export const offlineSyncService = new OfflineSyncService();