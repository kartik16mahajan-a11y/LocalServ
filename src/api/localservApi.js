// REST API client for LocalServ JSON Server, with local demo data fallback.
import {
  SERVICES_DATA, CITIES, CATEGORY_FILTERS, PLANS, COMBOS,
} from '../data/servicesData';
import { SEED_USERS, SEED_BOOKINGS, SEED_REVIEWS } from '../data/seedData';

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
const REQUEST_TIMEOUT_MS = 2500;

async function request(path, options = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json', ...options.headers },
      ...options,
      signal: controller.signal,
    });
    if (!response.ok) {
      const error = new Error(`API request failed with status ${response.status}`);
      error.status = response.status;
      throw error;
    }
    if (response.status === 204) return null;
    return await response.json();
  } finally {
    clearTimeout(timeoutId);
  }
}

async function getStaticJSON(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
  return response.json();
}

function readLocalStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved !== null ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocalStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Ignore storage quota errors. */ }
}

// Static plans/combos JSON API used by the Redux plans slice.
const BASE = import.meta.env.BASE_URL;
export const fetchPlansApi = () => getStaticJSON(`${BASE}api/plans.json`);
export const fetchCombosApi = () => getStaticJSON(`${BASE}api/combos.json`);

// India Post third-party pincode lookup.
export async function lookupPincode(pincode) {
  const base = import.meta.env.VITE_PINCODE_API || 'https://api.postalpincode.in/pincode';
  const data = await getStaticJSON(`${base}/${encodeURIComponent(pincode)}`);
  const result = data[0];
  if (!result || result.Status !== 'Success' || !result.PostOffice?.length) return [];
  return result.PostOffice.map((office) => ({ name: office.Name, district: office.District, state: office.State }));
}

// Catalog data is fetched in parallel; local catalog data is used when JSON Server is offline.
export async function fetchCatalog() {
  try {
    const [services, cities, categoryFilters, plans, combos] = await Promise.all([
      request('/services'), request('/cities'), request('/categoryFilters'), request('/plans'), request('/combos'),
    ]);
    return { ok: true, source: 'api', data: { services, cities, categoryFilters, plans, combos } };
  } catch (error) {
    return {
      ok: true, source: 'fallback', error: error.message || 'JSON Server unreachable. Using offline fallback data.',
      data: { services: SERVICES_DATA, cities: CITIES, categoryFilters: CATEGORY_FILTERS, plans: PLANS, combos: COMBOS },
    };
  }
}

export async function loginViaApi(email, password, role) {
  const normalizedEmail = email.trim().toLowerCase();
  try {
    const matches = await request(`/users?email=${encodeURIComponent(normalizedEmail)}`);
    const user = matches[0];
    if (!user) return { ok: false, error: 'No account found with this email. Please sign up first.', source: 'api' };
    if (user.password !== password) return { ok: false, error: 'Incorrect password. Please try again.', source: 'api' };
    if (user.role !== role) return { ok: false, error: `This email is registered as a ${user.role}. Please select "${user.role === 'user' ? 'User' : 'Provider'}" above.`, source: 'api' };
    return { ok: true, user, source: 'api' };
  } catch {
    const users = readLocalStorage('ls_users', SEED_USERS);
    const user = users.find((item) => item.email.toLowerCase() === normalizedEmail);
    if (!user) return { ok: false, error: 'No account found with this email. Please sign up first.', source: 'fallback' };
    if (user.password !== password) return { ok: false, error: 'Incorrect password. Please try again.', source: 'fallback' };
    if (user.role !== role) return { ok: false, error: `This email is registered as a ${user.role}. Please select "${user.role === 'user' ? 'User' : 'Provider'}" above.`, source: 'fallback' };
    return { ok: true, user, source: 'fallback' };
  }
}

export async function signupViaApi(data, servicesList = SERVICES_DATA) {
  const normalizedEmail = data.email.trim().toLowerCase();
  const common = {
    id: `${data.role === 'provider' ? 'p' : 'u'}-${Date.now()}`, role: data.role,
    name: data.name.trim(), email: normalizedEmail, password: data.password, phone: data.phone.trim(),
  };
  const service = servicesList.find((item) => item.id === data.serviceId);
  const newUser = data.role === 'provider'
    ? { ...common, serviceId: data.serviceId, experience: 1, rate: service?.startingPrice || 0, area: '', bio: '', skills: [], available: true }
    : { ...common, address: '', plan: 'basic', favourites: [] };
  try {
    const existing = await request(`/users?email=${encodeURIComponent(normalizedEmail)}`);
    if (existing.length) return { ok: false, error: 'An account with this email already exists. Please login.', source: 'api' };
    return { ok: true, user: await request('/users', { method: 'POST', body: JSON.stringify(newUser) }), source: 'api' };
  } catch {
    const users = readLocalStorage('ls_users', SEED_USERS);
    if (users.some((user) => user.email.toLowerCase() === normalizedEmail)) return { ok: false, error: 'An account with this email already exists. Please login.', source: 'fallback' };
    writeLocalStorage('ls_users', [...users, newUser]);
    return { ok: true, user: newUser, source: 'fallback' };
  }
}

export async function fetchUserById(id) {
  try { return { ok: true, user: await request(`/users/${encodeURIComponent(id)}`), source: 'api' }; }
  catch {
    const user = readLocalStorage('ls_users', SEED_USERS).find((item) => item.id === id) || null;
    return { ok: Boolean(user), user, source: 'fallback' };
  }
}

export async function updateUserViaApi(id, changes) {
  try { return { ok: true, user: await request(`/users/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify(changes) }), source: 'api' }; }
  catch {
    let updatedUser = null;
    const users = readLocalStorage('ls_users', SEED_USERS).map((user) => {
      if (user.id !== id) return user;
      updatedUser = { ...user, ...changes };
      return updatedUser;
    });
    writeLocalStorage('ls_users', users);
    return { ok: true, user: updatedUser, source: 'fallback' };
  }
}

export async function fetchBookings() {
  try { return { ok: true, data: await request('/bookings?_sort=createdAt&_order=desc'), source: 'api' }; }
  catch { return { ok: true, data: readLocalStorage('ls_bookings', SEED_BOOKINGS), source: 'fallback' }; }
}

export async function createBookingViaApi(booking) {
  try { return { ok: true, data: await request('/bookings', { method: 'POST', body: JSON.stringify(booking) }), source: 'api' }; }
  catch { return { ok: true, data: booking, source: 'fallback' }; }
}

export async function updateBookingViaApi(id, changes) {
  try { return { ok: true, data: await request(`/bookings/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify(changes) }), source: 'api' }; }
  catch { return { ok: true, data: changes, source: 'fallback' }; }
}

export async function fetchReviews() {
  try { return { ok: true, data: await request('/reviews?_sort=date&_order=desc'), source: 'api' }; }
  catch { return { ok: true, data: readLocalStorage('ls_reviews', SEED_REVIEWS), source: 'fallback' }; }
}

export async function createReviewViaApi(review) {
  try { return { ok: true, data: await request('/reviews', { method: 'POST', body: JSON.stringify(review) }), source: 'api' }; }
  catch { return { ok: true, data: review, source: 'fallback' }; }
}
