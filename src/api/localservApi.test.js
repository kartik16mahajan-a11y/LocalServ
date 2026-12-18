import { fetchCatalog, loginViaApi } from './localservApi';
import { SERVICES_DATA } from '../data/servicesData';
import { SEED_USERS } from '../data/seedData';

describe('localservApi', () => {
  const originalFetch = globalThis.fetch;

  afterEach(() => {
    globalThis.fetch = originalFetch;
    localStorage.clear();
  });

  it('fetches catalog data from the REST API when server is online', async () => {
    const mockService = [{ id: 'test-srv', title: 'Test Service' }];
    globalThis.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        status: 200,
        json: () => Promise.resolve(mockService),
      })
    );

    const res = await fetchCatalog();
    expect(res.ok).toBe(true);
    expect(res.source).toBe('api');
    expect(res.data.services).toEqual(mockService);
  });

  it('falls back to local mock catalog data when JSON server is offline', async () => {
    globalThis.fetch = vi.fn(() => Promise.reject(new Error('ECONNREFUSED')));

    const res = await fetchCatalog();
    expect(res.ok).toBe(true);
    expect(res.source).toBe('fallback');
    expect(res.data.services.length).toBe(SERVICES_DATA.length);
  });

  it('authenticates user via REST API and rejects wrong password or role', async () => {
    const apiUser = SEED_USERS[0];
    globalThis.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        status: 200,
        json: () => Promise.resolve([apiUser]),
      })
    );

    const okRes = await loginViaApi(apiUser.email, apiUser.password, 'user');
    expect(okRes.ok).toBe(true);
    expect(okRes.source).toBe('api');
    expect(okRes.user.id).toBe(apiUser.id);

    const badPass = await loginViaApi(apiUser.email, 'wrongpass', 'user');
    expect(badPass.ok).toBe(false);
    expect(badPass.error).toMatch(/Incorrect password/i);

    const badRole = await loginViaApi(apiUser.email, apiUser.password, 'provider');
    expect(badRole.ok).toBe(false);
    expect(badRole.error).toMatch(/registered as a user/i);
  });

  it('falls back to local demo accounts when API is unreachable during login', async () => {
    globalThis.fetch = vi.fn(() => Promise.reject(new Error('Network down')));

    const res = await loginViaApi('user@localserv.in', 'user123', 'user');
    expect(res.ok).toBe(true);
    expect(res.source).toBe('fallback');
    expect(res.user.email).toBe('user@localserv.in');
  });
});
