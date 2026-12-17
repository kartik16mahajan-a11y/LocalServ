import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import PlansPage from './PlansPage';
import { renderWithProviders } from '../../test/testUtils';

const plans = [
  { id: 'basic', name: 'LocalServ Standard', monthly: 0, yearly: 0, description: 'Free tier', features: ['Feature A'] },
  { id: 'plus', name: 'LocalServ Premium Pass', monthly: 299, yearly: 2499, popular: true, description: 'Paid tier', features: ['Feature B'] },
];
const combos = [
  { id: 'combo-1', serviceId: 'house-cleaning', icon: '🏡', title: 'Home Care Elite Combo', desc: 'Cleaning bundle', originalPrice: 1697, bundlePrice: 1299, save: 'Save 25%' },
];

function mockFetchSuccess() {
  vi.stubGlobal('fetch', vi.fn((url) => Promise.resolve({
    ok: true,
    json: () => Promise.resolve(String(url).includes('plans') ? plans : combos),
  })));
}

describe('PlansPage', () => {
  beforeEach(mockFetchSuccess);
  afterEach(() => vi.unstubAllGlobals());

  it('shows loading, then plans and combos from the API', async () => {
    renderWithProviders(<PlansPage />);
    expect(screen.getByText('Loading plans and combos...')).toBeInTheDocument();
    expect(await screen.findByText('LocalServ Premium Pass')).toBeInTheDocument();
    expect(screen.getByText('Home Care Elite Combo')).toBeInTheDocument();
    expect(screen.getByText('You save ₹398')).toBeInTheDocument();
  });

  it('switches the price when Yearly billing is selected', async () => {
    renderWithProviders(<PlansPage />);
    expect(await screen.findByText('LocalServ Premium Pass')).toBeInTheDocument();
    expect(screen.getByText('299')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Yearly Billing/i }));
    expect(screen.getByText('2,499')).toBeInTheDocument();
  });

  it('asks guests to log in when they choose a plan', async () => {
    renderWithProviders(<PlansPage />);
    await screen.findByText('LocalServ Premium Pass');
    fireEvent.click(screen.getByRole('button', { name: /Choose Premium Pass/i }));
    expect(screen.getByText('Please login to choose a plan.')).toBeInTheDocument();
  });

  it('shows an error and retry button when the API fails', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.resolve({ ok: false, status: 500 })));
    renderWithProviders(<PlansPage />);
    expect(await screen.findByRole('alert')).toHaveTextContent('Request failed (500)');
    mockFetchSuccess();
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByText('LocalServ Premium Pass')).toBeInTheDocument();
  });

  it('shows an empty state when the API returns no data', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve([]) })));
    renderWithProviders(<PlansPage />);
    expect(await screen.findByText(/No plans are available right now/i)).toBeInTheDocument();
  });
});
