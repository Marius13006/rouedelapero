import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TestWrapper } from '../test/utils';
import HomePage from '../pages/HomePage';

describe('HomePage', () => {
  it('renders without crashing', () => {
    render(
      <TestWrapper>
        <HomePage />
      </TestWrapper>
    );
    
    expect(screen.getByRole('heading')).toBeDefined();
  });
});