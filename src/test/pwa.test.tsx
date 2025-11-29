import { describe, it, expect, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react-hooks';
import { usePWA } from '../core/hooks/use-pwa';
import { wrapper } from '../test/utils';

describe('PWA Hook', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should detect online status correctly', () => {
    const { result } = renderHook(() => usePWA(), { wrapper });

    expect(result.current.isOnline).toBe(true);

    act(() => {
      Object.defineProperty(navigator, 'onLine', { value: false });
      window.dispatchEvent(new Event('offline'));
    });

    expect(result.current.isOnline).toBe(false);
  });

  it('should handle PWA updates', async () => {
    const { result } = renderHook(() => usePWA(), { wrapper });

    // Simuler une mise à jour disponible
    act(() => {
      // Simuler l'événement de mise à jour du service worker
      const registration = { waiting: {} };
      navigator.serviceWorker.dispatchEvent(
        new CustomEvent('controllerchange', { detail: registration })
      );
    });

    expect(result.current.needsRefresh).toBe(true);

    // Tester la mise à jour
    await act(async () => {
      await result.current.updateServiceWorker();
    });

    expect(result.current.needsRefresh).toBe(false);
  });
});