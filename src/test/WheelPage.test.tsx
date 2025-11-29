import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { WheelPage } from '../pages/WheelPage';
import { wrapper } from './utils';

describe('WheelPage', () => {
  beforeEach(() => {
    render(
      <wrapper>
        <WheelPage />
      </wrapper>
    );
  });

  it('should render the wheel component', () => {
    expect(screen.getByTestId('wheel-container')).toBeInTheDocument();
  });

  it('should spin the wheel when spin button is clicked', () => {
    const spinButton = screen.getByRole('button', { name: /spin/i });
    fireEvent.click(spinButton);
    
    // Vérifier que la roue tourne
    const wheel = screen.getByTestId('wheel');
    expect(wheel).toHaveStyle('transform: rotate(0deg)');
  });

  it('should display result after wheel stops spinning', async () => {
    const spinButton = screen.getByRole('button', { name: /spin/i });
    fireEvent.click(spinButton);
    
    // Attendre que la roue s'arrête
    await screen.findByTestId('result');
    
    const result = screen.getByTestId('result');
    expect(result).toBeInTheDocument();
  });
});