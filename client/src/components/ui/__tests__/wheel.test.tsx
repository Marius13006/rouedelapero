import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Wheel } from '@/components/ui/wheel';
import { TestWrapper as Wrapper } from '@/test/utils';

describe('Wheel', () => {
  const mockItems = ['Item 1', 'Item 2', 'Item 3', 'Item 4'];

  it('should render the wheel container', () => {
    render(
      <Wrapper>
        <Wheel rotation={0} isSpinning={false} items={mockItems} />
      </Wrapper>
    );
    const container = screen.getByTestId('wheel-container');
    expect(container).toBeDefined();
  });

  it('should not show result while spinning', () => {
    render(
      <Wrapper>
        <Wheel rotation={180} isSpinning={true} items={mockItems} />
      </Wrapper>
    );
    const result = screen.queryByTestId('result');
    expect(result).toBeNull();
  });

  it('should show result after spinning stops', () => {
    render(
      <Wrapper>
        <Wheel rotation={90} isSpinning={false} items={mockItems} />
      </Wrapper>
    );
    const result = screen.getByTestId('result');
    expect(result).toBeDefined();
    expect(result.textContent).toBe(mockItems[1]); // À 90 degrés, devrait montrer le deuxième élément
  });
});