import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import servicesFilterReducer from '../../store/servicesFilterSlice';
import { ToastProvider } from '../../context/ToastContext';
import { AuthProvider } from '../../context/AuthContext';
import { DataProvider } from '../../context/DataContext';
import ServicesPage from './ServicesPage';
import { SERVICES_DATA } from '../../data/servicesData';

function renderServicesPage(initialRoute = '/services') {
  const testStore = configureStore({
    reducer: { servicesFilter: servicesFilterReducer },
  });

  return render(
    <Provider store={testStore}>
      <MemoryRouter initialEntries={[initialRoute]}>
        <ToastProvider>
          <AuthProvider>
            <DataProvider>
              <ServicesPage />
            </DataProvider>
          </AuthProvider>
        </ToastProvider>
      </MemoryRouter>
    </Provider>
  );
}

describe('ServicesPage', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    localStorage.clear();
    globalThis.fetch = vi.fn(() => Promise.reject(new Error('Offline')));
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('renders smaller fallback subset (8 services) with cover images when server is offline', async () => {
    renderServicesPage();

    await waitFor(() => {
      expect(screen.getByText('Electrician')).toBeInTheDocument();
    });

    const images = screen.getAllByRole('img');
    expect(images).toHaveLength(SERVICES_DATA.length);
    expect(SERVICES_DATA.length).toBe(8);
  });

  it('matches only AC Repair when navigated from the landing page AC Repair trending button', async () => {
    renderServicesPage('/services?search=AC%20Repair');

    await waitFor(() => {
      expect(screen.getByText('AC Repair')).toBeInTheDocument();
    });
    expect(screen.queryByText('Electrician')).not.toBeInTheDocument();
    expect(screen.queryByText('Computer Repair')).not.toBeInTheDocument();
  });

  it('filters services by category chip and debounced search input', async () => {
    const user = userEvent.setup();
    renderServicesPage();

    await waitFor(() => {
      expect(screen.getByText('Electrician')).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: 'Tech & Gadgets' }));
    expect(screen.getByText('Computer Repair')).toBeInTheDocument();
    expect(screen.queryByText('Electrician')).not.toBeInTheDocument();

    const searchInput = screen.getByLabelText('Search services');
    await user.type(searchInput, 'Laptop');

    await waitFor(() => {
      expect(screen.getByText('Computer Repair')).toBeInTheDocument();
    });
  });
});
