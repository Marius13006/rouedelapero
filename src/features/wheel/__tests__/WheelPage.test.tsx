import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import { AppProvider } from '../core/providers/AppProvider';
import { WheelPage } from '../features/wheel/components/WheelPage';

describe('WheelPage Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render the wheel page correctly', () => {
    render(
      <MemoryRouter>
        <AppProvider>
          <WheelPage />
        </AppProvider>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading')).toBeInTheDocument();
  });

  it('should start spinning when triggered', async () => {
    render(
      <MemoryRouter>
        <AppProvider>
          <WheelPage />
        </AppProvider>
      </MemoryRouter>
    );

    const spinButton = screen.getByRole('button', { name: /tourner/i });
    await userEvent.click(spinButton);

    expect(spinButton).toBeDisabled();
    await waitFor(() => {
      expect(spinButton).toBeEnabled();
    });
  });

  it('should handle offline mode correctly', async () => {
    // Simuler mode hors-ligne
    Object.defineProperty(navigator, 'onLine', { value: false, writable: true });

    render(
      <MemoryRouter>
        <AppProvider>
          <WheelPage />
        </AppProvider>
      </MemoryRouter>
    );

    const offlineIndicator = screen.getByText(/hors-ligne/i);
    expect(offlineIndicator).toBeInTheDocument();

    // Simuler retour en ligne
    Object.defineProperty(navigator, 'onLine', { value: true, writable: true });
    window.dispatchEvent(new Event('online'));

    await waitFor(() => {
      expect(screen.queryByText(/hors-ligne/i)).not.toBeInTheDocument();
    });
  });
});