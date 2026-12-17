import { render } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Provider } from 'react-redux';
import { createStore } from '../store/store';
import { ThemeProvider } from '../context/ThemeContext';
import { ToastProvider } from '../context/ToastContext';
import { AuthProvider } from '../context/AuthContext';
import { DataProvider } from '../context/DataContext';

// eslint-disable-next-line react-refresh/only-export-components
function LocationDisplay() {
  const { pathname, search } = useLocation();
  return <div data-testid="location-display">{`${pathname}${search}`}</div>;
}

export function renderWithProviders(ui, { route = '/' } = {}) {
  return render(
    <Provider store={createStore()}>
      <MemoryRouter initialEntries={[route]}>
        <ThemeProvider>
          <ToastProvider>
            <AuthProvider>
              <DataProvider>
                {ui}
                <LocationDisplay />
              </DataProvider>
            </AuthProvider>
          </ToastProvider>
        </ThemeProvider>
      </MemoryRouter>
    </Provider>
  );
}
