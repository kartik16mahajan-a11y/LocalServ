import { describe, it, expect } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import Footer from './Footer';
import { renderWithProviders } from '../../test/testUtils';

describe('Footer', () => {
  it('validates city availability input and prevents single-character false matches', () => {
    renderWithProviders(<Footer />);

    const cityInput = screen.getByLabelText('Enter your city');
    const checkBtn = screen.getByRole('button', { name: 'Check' });

    fireEvent.change(cityInput, { target: { value: 'a' } });
    fireEvent.click(checkBtn);
    expect(screen.getAllByText('Please enter at least 2 characters.').length).toBeGreaterThan(0);

    fireEvent.change(cityInput, { target: { value: 'Mumbai' } });
    fireEvent.click(checkBtn);
    expect(screen.getAllByText(/Good news! LocalServ is available in Mumbai/i).length).toBeGreaterThan(0);

    fireEvent.change(cityInput, { target: { value: 'Jaipur' } });
    fireEvent.click(checkBtn);
    expect(screen.getAllByText('Sorry, we are not in that city yet. Coming soon!').length).toBeGreaterThan(0);
  });

  it('validates newsletter email, persists subscription, and detects duplicates', () => {
    renderWithProviders(<Footer />);

    const emailInput = screen.getByLabelText('Enter your email for updates');
    const joinBtn = screen.getByRole('button', { name: 'Join' });

    fireEvent.change(emailInput, { target: { value: 'bad-email' } });
    fireEvent.click(joinBtn);
    expect(screen.getAllByText('Please enter a valid email address.').length).toBeGreaterThan(0);

    fireEvent.change(emailInput, { target: { value: 'nikhil@example.com' } });
    fireEvent.click(joinBtn);
    expect(screen.getAllByText('Subscribed! You will receive our latest offers.').length).toBeGreaterThan(0);
    expect(JSON.parse(localStorage.getItem('ls_newsletter'))).toContain('nikhil@example.com');

    fireEvent.change(emailInput, { target: { value: 'nikhil@example.com' } });
    fireEvent.click(joinBtn);
    expect(screen.getAllByText('This email is already subscribed to LocalServ updates.').length).toBeGreaterThan(0);
  });

  it('opens and closes legal policy modal', () => {
    renderWithProviders(<Footer />);

    fireEvent.click(screen.getByRole('button', { name: 'Privacy Policy' }));
    expect(screen.getByRole('dialog', { name: 'Privacy Policy' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Got it' }));
    expect(screen.queryByRole('dialog', { name: 'Privacy Policy' })).not.toBeInTheDocument();
  });
});
