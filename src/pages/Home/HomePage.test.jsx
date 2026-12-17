import { describe, it, expect } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import HomePage from './HomePage';
import { SERVICES_DATA, CITIES } from '../../data/servicesData';
import { renderWithProviders } from '../../test/testUtils';

describe('HomePage', () => {
  it('renders hero heading, dynamic stats, and core homepage sections', () => {
    renderWithProviders(<HomePage />);

    expect(screen.getByRole('heading', { name: /Trusted Help for Your Home/i })).toBeInTheDocument();
    expect(screen.getByText(`${SERVICES_DATA.length}+`)).toBeInTheDocument();
    expect(screen.getByText(String(CITIES.length))).toBeInTheDocument();
    expect(screen.getByText('Most Popular Professional Services')).toBeInTheDocument();
    expect(screen.getByText('How LocalServ Works')).toBeInTheDocument();
    expect(screen.getByText('The LocalServ Quality Guarantee')).toBeInTheDocument();
    expect(screen.getByText('Loved by 50,000+ Happy Customers')).toBeInTheDocument();
  });

  it('shows autocomplete suggestions when typing and closes on Escape', async () => {
    renderWithProviders(<HomePage />);

    const searchInput = screen.getByLabelText('Search services');
    fireEvent.focus(searchInput);
    fireEvent.change(searchInput, { target: { value: 'Plumber' } });

    expect(await screen.findByRole('listbox', { name: 'Service suggestions' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: /Plumber/i })).toBeInTheDocument();

    fireEvent.keyDown(searchInput, { key: 'Escape' });
    expect(screen.queryByRole('listbox', { name: 'Service suggestions' })).not.toBeInTheDocument();
  });

  it('navigates with search query and selected city on form submit', () => {
    renderWithProviders(<HomePage />);

    fireEvent.change(screen.getByLabelText('Select city'), { target: { value: 'blr' } });
    fireEvent.change(screen.getByLabelText('Search services'), { target: { value: 'Electrician' } });
    fireEvent.click(screen.getByRole('button', { name: 'Search' }));

    expect(screen.getByTestId('location-display')).toHaveTextContent('/services?search=Electrician&city=blr');
  });

  it('navigates to matching AC query when clicking trending AC Repair tag', () => {
    renderWithProviders(<HomePage />);

    fireEvent.click(screen.getByRole('button', { name: /AC Repair/i }));

    expect(screen.getByTestId('location-display')).toHaveTextContent('/services?search=AC');
  });
});
