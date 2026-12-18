import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { ToastProvider } from '../context/ToastContext';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { DataProvider } from '../context/DataContext';
import AuthModal from './AuthModal';

function TestHost() {
  const { authModal, openAuth, currentUser } = useAuth();
  return (
    <div>
      <button type="button" onClick={() => openAuth('login', 'user')}>Open Login</button>
      {currentUser && <span data-testid="logged-in-user">{currentUser.email}</span>}
      {authModal.open && <AuthModal />}
    </div>
  );
}

function renderWithProviders() {
  return render(
    <MemoryRouter>
      <ToastProvider>
        <AuthProvider>
          <DataProvider>
            <TestHost />
          </DataProvider>
        </AuthProvider>
      </ToastProvider>
    </MemoryRouter>
  );
}

describe('AuthModal', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    localStorage.clear();
    // Simulate offline fallback so test doesn't depend on a running json-server
    globalThis.fetch = vi.fn(() => Promise.reject(new Error('Offline')));
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('shows validation errors when submitting empty login form', async () => {
    const user = userEvent.setup();
    renderWithProviders();

    await user.click(screen.getByRole('button', { name: 'Open Login' }));
    const submitBtn = screen.getAllByRole('button', { name: 'Login' }).find((btn) => btn.type === 'submit');
    await user.click(submitBtn);

    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument();
    expect(screen.getByText('Password must be at least 6 characters.')).toBeInTheDocument();
  });

  it('fills demo credentials and logs in successfully', async () => {
    const user = userEvent.setup();
    renderWithProviders();

    await user.click(screen.getByRole('button', { name: 'Open Login' }));
    await user.click(screen.getByRole('button', { name: 'Fill' }));
    const submitBtn = screen.getAllByRole('button', { name: 'Login' }).find((btn) => btn.type === 'submit');
    await user.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByTestId('logged-in-user')).toHaveTextContent('user@localserv.in');
    });
  });
});
