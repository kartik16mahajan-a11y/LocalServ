import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, screen, waitFor } from '@testing-library/react';
import ProviderDashboard from './ProviderDashboard';
import { renderWithProviders } from '../../test/testUtils';

beforeEach(() => localStorage.setItem('ls_session', JSON.stringify('p-vikram')));
afterEach(() => vi.unstubAllGlobals());

describe('ProviderDashboard', () => {
  it('shows the provider name and stat cards', () => {
    renderWithProviders(<ProviderDashboard />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent("Vikram Singh's Dashboard");
    expect(screen.getByText('New Requests')).toBeInTheDocument();
    expect(screen.getByText('Earnings')).toBeInTheDocument();
  });

  it('accepts a request and removes it from Requests', () => {
    renderWithProviders(<ProviderDashboard />);
    fireEvent.click(screen.getByRole('tab', { name: /Requests/i }));
    expect(screen.getByText('Incoming Service Requests')).toBeInTheDocument();
    const before = screen.getAllByRole('button', { name: /Accept/i }).length;
    fireEvent.click(screen.getAllByRole('button', { name: /Accept/i })[0]);
    expect(screen.getByText(/accepted\./i)).toBeInTheDocument();
    expect(screen.queryAllByRole('button', { name: /Accept/i })).toHaveLength(before - 1);
  });

  it('declines a request and removes it from the list', () => {
    renderWithProviders(<ProviderDashboard />);
    fireEvent.click(screen.getByRole('tab', { name: /Requests/i }));
    const buttons = screen.getAllByRole('button', { name: 'Decline' });
    fireEvent.click(buttons[0]);
    expect(screen.getByText('Request declined.')).toBeInTheDocument();
    expect(screen.queryAllByRole('button', { name: 'Decline' })).toHaveLength(buttons.length - 1);
  });

  it('toggles availability and disables Accept while offline', () => {
    renderWithProviders(<ProviderDashboard />);
    fireEvent.click(screen.getByLabelText('Available for jobs'));
    expect(screen.getByText('You are now offline.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /Requests/i }));
    screen.getAllByRole('button', { name: /Accept/i }).forEach((button) => expect(button).toBeDisabled());
  });

  it('validates the profile form', () => {
    renderWithProviders(<ProviderDashboard />);
    fireEvent.click(screen.getByRole('button', { name: /Edit Profile/i }));
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { name: 'name', value: 'Ab' } });
    fireEvent.change(screen.getByLabelText(/Mobile Number/i), { target: { name: 'phone', value: '12345' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save Changes' }));
    expect(screen.getByText('Name must be at least 3 characters.')).toBeInTheDocument();
    expect(screen.getByText('Enter a valid 10-digit mobile number.')).toBeInTheDocument();
  });

  it('adds a skill and blocks a duplicate', () => {
    renderWithProviders(<ProviderDashboard />);
    const input = screen.getByLabelText('New skill');
    fireEvent.change(input, { target: { value: 'Soldering' } });
    fireEvent.click(screen.getByRole('button', { name: 'Add' }));
    expect(screen.getByText('Soldering')).toBeInTheDocument();
    fireEvent.change(input, { target: { value: 'soldering' } });
    fireEvent.click(screen.getByRole('button', { name: 'Add' }));
    expect(screen.getByText('That skill is already added.')).toBeInTheDocument();
  });

  it('looks up a pincode and fills the service area', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.resolve({
      ok: true,
      json: () => Promise.resolve([{ Status: 'Success', PostOffice: [{ Name: 'Phase 8', District: 'Mohali', State: 'Punjab' }] }]),
    })));
    renderWithProviders(<ProviderDashboard />);
    fireEvent.click(screen.getByRole('button', { name: /Edit Profile/i }));
    fireEvent.change(screen.getByLabelText('Pincode'), { target: { value: '160055' } });
    fireEvent.click(screen.getByRole('button', { name: 'Search' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Phase 8, Mohali' }));
    expect(screen.getByLabelText(/Service Area/i)).toHaveValue('Phase 8, Mohali');
  });

  it('shows an error when the pincode API is down', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('network'))));
    renderWithProviders(<ProviderDashboard />);
    fireEvent.click(screen.getByRole('button', { name: /Edit Profile/i }));
    fireEvent.change(screen.getByLabelText('Pincode'), { target: { value: '160055' } });
    fireEvent.click(screen.getByRole('button', { name: 'Search' }));
    await waitFor(() => expect(screen.getByText(/Could not reach the pincode service/i)).toBeInTheDocument());
  });
});
