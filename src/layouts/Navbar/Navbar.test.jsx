import { describe, it, expect } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import Navbar from './Navbar';
import { renderWithProviders } from '../../test/testUtils';

describe('Navbar', () => {
  it('toggles dark mode and returns to the system default', () => {
    renderWithProviders(<Navbar />);
    fireEvent.click(screen.getByRole('button', { name: 'Switch to dark theme' }));
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('ls_theme')).toBe('dark');
    fireEvent.click(screen.getByRole('button', { name: 'Switch to light theme' }));
    expect(document.documentElement.dataset.theme).toBeUndefined();
    expect(localStorage.getItem('ls_theme')).toBeNull();
  });

  it('renders guest links and login button when logged out', () => {
    renderWithProviders(<Navbar />);

    expect(screen.getByRole('link', { name: /LocalServ/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Services' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Plans & Combos' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /My Bookings/i })).not.toBeInTheDocument();
  });

  it('renders user navigation, active booking badge, and logs out cleanly', () => {
    localStorage.setItem('ls_session', JSON.stringify('u-kartik'));

    renderWithProviders(<Navbar />);

    expect(screen.getByRole('link', { name: /My Bookings/i })).toBeInTheDocument();
    expect(screen.getByText('Kartik')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Logout' }));

    expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument();
    expect(screen.getByText('You have been logged out.')).toBeInTheDocument();
  });

  it('toggles mobile drawer and closes it on Escape key', () => {
    renderWithProviders(<Navbar />);

    const toggleBtn = screen.getByRole('button', { name: 'Open menu' });
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(toggleBtn);
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');
    expect(document.getElementById('mobile-nav-drawer')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');
    expect(document.getElementById('mobile-nav-drawer')).not.toBeInTheDocument();
  });
});
