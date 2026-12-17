import { describe, expect, it } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import AuthModal from './AuthModal';
import { renderWithProviders } from '../test/testUtils';

describe('AuthModal', () => {
  it('reveals the password and logs in a demo user', async () => {
    renderWithProviders(<AuthModal />);

    fireEvent.click(screen.getByRole('button', { name: 'Show passwords' }));
    fireEvent.click(screen.getByRole('button', { name: 'Fill' }));
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'text');

    fireEvent.click(screen.getAllByRole('button', { name: 'Login' }).at(-1));

    expect(await screen.findByText(/Welcome back, Kartik Mahajan!/i)).toBeInTheDocument();
    expect(screen.getByTestId('location-display')).toHaveTextContent('/profile');
  });

  it('announces a role mismatch accessibly', async () => {
    renderWithProviders(<AuthModal />);

    fireEvent.click(screen.getByRole('button', { name: /Provider/i }));
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'user@localserv.in' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'user123' } });
    fireEvent.click(screen.getAllByRole('button', { name: 'Login' }).at(-1));

    expect(await screen.findByRole('alert')).toHaveTextContent(/registered as a user/i);
    expect(screen.getByRole('button', { name: /Provider/i })).toHaveAttribute('aria-pressed', 'true');
  });
});
