import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import LoginPage from '../src/pages/login';
import RegisterPage from '../src/pages/register';

describe('LoginPage', () => {
  it('renders the login form, overview panel, and register link', () => {
    render(<LoginPage />);

    expect(
      screen.getByRole('heading', { name: /^sign in$/i })
    ).toBeTruthy();
    expect(screen.getByText(/workspace at a glance/i)).toBeTruthy();
    expect(screen.getByText('128')).toBeTruthy();
    expect(screen.getByText('94.2%')).toBeTruthy();
    expect(screen.getByLabelText(/work email/i)).toBeTruthy();
    expect(screen.getByLabelText(/^password$/i)).toBeTruthy();
    expect(
      screen.getByRole('link', { name: /create an account/i }).getAttribute('href')
    ).toBe('/register');
  });

  it('toggles password visibility', () => {
    render(<LoginPage />);

    const passwordInput = screen.getByLabelText(
      /^password$/i
    ) as HTMLInputElement;
    expect(passwordInput.type).toBe('password');

    fireEvent.click(screen.getByRole('button', { name: /show password/i }));
    expect(passwordInput.type).toBe('text');

    fireEvent.click(screen.getByRole('button', { name: /hide password/i }));
    expect(passwordInput.type).toBe('password');
  });

  it('validates fields and shows prototype notice on valid submit', () => {
    render(<LoginPage />);

    fireEvent.click(screen.getByRole('button', { name: /^sign in$/i }));
    expect(screen.getByText(/enter your work email/i)).toBeTruthy();
    expect(screen.getByText(/enter your password/i)).toBeTruthy();

    fireEvent.change(screen.getByLabelText(/work email/i), {
      target: { value: 'sam@company.com' },
    });
    fireEvent.change(screen.getByLabelText(/^password$/i), {
      target: { value: 'secretpass' },
    });
    fireEvent.click(screen.getByRole('button', { name: /^sign in$/i }));

    expect(screen.getByRole('status').textContent).toMatch(/prototype ui only/i);
  });

  it('shows prototype notice when clicking forgot password', () => {
    render(<LoginPage />);

    fireEvent.click(screen.getByRole('button', { name: /forgot password\?/i }));
    expect(screen.getByRole('status').textContent).toMatch(/password reset/i);
  });
});

describe('RegisterPage', () => {
  it('renders the register form and login link', () => {
    render(<RegisterPage />);

    expect(
      screen.getByRole('heading', { name: /create your account/i })
    ).toBeTruthy();
    expect(screen.getByLabelText(/full name/i)).toBeTruthy();
    expect(screen.getByLabelText(/work email/i)).toBeTruthy();
    expect(screen.getByLabelText(/^password$/i)).toBeTruthy();
    expect(screen.getByLabelText(/^confirm password$/i)).toBeTruthy();
    expect(
      screen.getByRole('link', { name: /^sign in$/i }).getAttribute('href')
    ).toBe('/login');
  });

  it('validates password length and mismatch before showing notice', () => {
    render(<RegisterPage />);

    fireEvent.change(screen.getByLabelText(/full name/i), {
      target: { value: 'Sam Carter' },
    });
    fireEvent.change(screen.getByLabelText(/work email/i), {
      target: { value: 'sam@company.com' },
    });
    fireEvent.change(screen.getByLabelText(/^password$/i), {
      target: { value: 'short' },
    });
    fireEvent.change(screen.getByLabelText(/^confirm password$/i), {
      target: { value: 'different' },
    });
    fireEvent.click(screen.getByRole('button', { name: /create account/i }));

    expect(
      screen.getByText(/password must be at least 8 characters/i)
    ).toBeTruthy();
    expect(screen.getByText(/passwords do not match/i)).toBeTruthy();

    fireEvent.change(screen.getByLabelText(/^password$/i), {
      target: { value: 'strongpass123' },
    });
    fireEvent.change(screen.getByLabelText(/^confirm password$/i), {
      target: { value: 'strongpass123' },
    });
    fireEvent.click(screen.getByRole('button', { name: /create account/i }));

    expect(screen.getByRole('status').textContent).toMatch(/prototype ui only/i);
  });

  it('toggles visibility on both password inputs independently', () => {
    render(<RegisterPage />);

    const passwordInput = screen.getByLabelText(
      /^password$/i
    ) as HTMLInputElement;
    const confirmInput = screen.getByLabelText(
      /^confirm password$/i
    ) as HTMLInputElement;

    fireEvent.click(screen.getByRole('button', { name: /^show password$/i }));
    expect(passwordInput.type).toBe('text');
    expect(confirmInput.type).toBe('password');

    fireEvent.click(
      screen.getByRole('button', { name: /show confirm password/i })
    );
    expect(confirmInput.type).toBe('text');
  });
});
