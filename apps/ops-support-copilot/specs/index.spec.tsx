import React from 'react';
import { render } from '@testing-library/react';
import Index from '../src/pages/index';

describe('Index', () => {
  it('renders the prototype dashboard and architecture summary', () => {
    const { getByRole, getByText } = render(<Index />);

    expect(getByRole('heading', { name: /good morning, sam/i })).toBeTruthy();
    expect(getByRole('heading', { name: /system architecture/i })).toBeTruthy();
    expect(getByText(/not connected to a live model/i)).toBeTruthy();
  });
});
