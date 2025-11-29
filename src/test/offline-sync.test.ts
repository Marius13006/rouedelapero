import { describe, it, expect, vi } from 'vitest';
import { offlineSyncService } from '../core/services/offline-sync';

describe('Offline Sync Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it('should queue operations when offline', async () => {
    Object.defineProperty(navigator, 'onLine', { value: false });

    const operation = {
      type: 'CREATE',
      endpoint: '/api/parties',
      payload: { name: 'Test Party' },
    };

    await offlineSyncService.enqueueOperation(
      operation.type,
      operation.endpoint,
      operation.payload
    );

    const queue = await offlineSyncService['getQueue']();
    expect(queue).toHaveLength(1);
    expect(queue[0]).toMatchObject({
      type: operation.type,
      endpoint: operation.endpoint,
      payload: operation.payload,
    });
  });

  it('should process queue when coming online', async () => {
    const mockFetch = vi.fn().mockResolvedValue({ ok: true });
    global.fetch = mockFetch;

    // Simuler hors-ligne et ajouter une opération
    Object.defineProperty(navigator, 'onLine', { value: false });
    await offlineSyncService.enqueueOperation(
      'CREATE',
      '/api/parties',
      { name: 'Test Party' }
    );

    // Simuler retour en ligne
    Object.defineProperty(navigator, 'onLine', { value: true });
    window.dispatchEvent(new Event('online'));

    // Vérifier que l'opération a été traitée
    await new Promise(resolve => setTimeout(resolve, 100));
    expect(mockFetch).toHaveBeenCalled();

    const queue = await offlineSyncService['getQueue']();
    expect(queue).toHaveLength(0);
  });

  it('should handle failed operations correctly', async () => {
    const mockFetch = vi.fn().mockRejectedValue(new Error('Network error'));
    global.fetch = mockFetch;

    await offlineSyncService.enqueueOperation(
      'CREATE',
      '/api/parties',
      { name: 'Test Party' }
    );

    Object.defineProperty(navigator, 'onLine', { value: true });
    await offlineSyncService['processQueue']();

    const queue = await offlineSyncService['getQueue']();
    expect(queue).toHaveLength(1);
    expect(queue[0].retryCount).toBe(1);
  });
});