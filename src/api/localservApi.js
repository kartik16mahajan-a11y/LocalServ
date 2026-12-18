// REST API client for LocalServ JSON Web Server (json-server on port 3001)
// Demonstrates async/await, fetch, error/timeout handling, and graceful fallback
// to local mock/seed data when the JSON server is turned off.

import {
  SERVICES_DATA,
  CITIES,
  CATEGORY_FILTERS,
  PLANS,
  COMBOS,
} from '../data/servicesData';
import { SEED_USERS, SEED_BOOKINGS, SEED_REVIEWS } from '../data/seedData';

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
const REQUEST_TIMEOUT_MS = 2500;

async function request(path, options = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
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

function readLocalStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved !== null ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocalStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

// ── Catalog (Services, Cities, Categories, Plans, Combos) ──────────────────
export async function fetchCatalog() {
  try {
    const [services, cities, categoryFilters, plans, combos] = await Promise.all([
      request('/services'),
      request('/cities'),
      request('/categoryFilters'),
      request('/plans'),
      request('/combos'),
    ]);

    return {
      ok: true,
      source: 'api',
      data: { services, cities, categoryFilters, plans, combos },
    };
  } catch (err) {
    return {
      ok: true,
      source: 'fallback',
      error: err.message || 'JSON Server unreachable. Using offline fallback data.',
      data: {
        services: SERVICES_DATA,
        cities: CITIES,
        categoryFilters: CATEGORY_FILTERS,
        plans: PLANS,
        combos: COMBOS,
      },
    };
  }
}

// ── Authentication via REST API (with offline fallback) ────────────────────
export async function loginViaApi(email, password, role) {
  const normalizedEmail = email.trim().toLowerCase();

  try {
    const matches = await request(`/users?email=${encodeURIComponent(normalizedEmail)}`);
    const user = matches[0];

    if (!user) {
      return { ok: false, error: 'No account found with this email. Please sign up first.', source: 'api' };
    }
    if (user.password !== password) {
      return { ok: false, error: 'Incorrect password. Please try again.', source: 'api' };
    }
    if (user.role !== role) {
      return {
        ok: false,
        error: `This email is registered as a ${user.role}. Please select "${user.role === 'user' ? 'User' : 'Provider'}" above.`,
        source: 'api',
      };
    }

    return { ok: true, user, source: 'api' };
  } catch {
    // Fallback to localStorage / SEED_USERS when JSON server is off
    const localUsers = readLocalStorage('ls_users', SEED_USERS);
    const user = localUsers.find((u) => u.email.toLowerCase() === normalizedEmail);
    if (!user) {
      return { ok: false, error: 'No account found with this email. Please sign up first.', source: 'fallback' };
    }
    if (user.password !== password) {
      return { ok: false, error: 'Incorrect password. Please try again.', source: 'fallback' };
    }
    if (user.role !== role) {
      return {
        ok: false,
        error: `This email is registered as a ${user.role}. Please select "${user.role === 'user' ? 'User' : 'Provider'}" above.`,
        source: 'fallback',
      };
    }
    return { ok: true, user, source: 'fallback' };
  }
}

export async function signupViaApi(data, servicesList = SERVICES_DATA) {
  const normalizedEmail = data.email.trim().toLowerCase();

  const common = {
    id: `${data.role === 'provider' ? 'p' : 'u'}-${Date.now()}`,
    role: data.role,
    name: data.name.trim(),
    email: normalizedEmail,
    password: data.password,
    phone: data.phone.trim(),
  };

  let newUser;
  if (data.role === 'provider') {
    const service = servicesList.find((s) => s.id === data.serviceId);
    newUser = {
      ...common,
      serviceId: data.serviceId,
      experience: 1,
      rate: service ? service.startingPrice : 0,
      area: '',
      bio: '',
      skills: [],
      available: true,
    };
  } else {
    newUser = { ...common, address: '', plan: 'basic', favourites: [] };
  }

  try {
    const existing = await request(`/users?email=${encodeURIComponent(normalizedEmail)}`);
    if (existing.length > 0) {
      return { ok: false, error: 'An account with this email already exists. Please login.', source: 'api' };
    }
    const created = await request('/users', {
      method: 'POST',
      body: JSON.stringify(newUser),
    });
    return { ok: true, user: created, source: 'api' };
  } catch {
    const localUsers = readLocalStorage('ls_users', SEED_USERS);
    if (localUsers.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return { ok: false, error: 'An account with this email already exists. Please login.', source: 'fallback' };
    }
    const updated = [...localUsers, newUser];
    writeLocalStorage('ls_users', updated);
    return { ok: true, user: newUser, source: 'fallback' };
  }
}

export async function fetchUserById(id) {
  try {
    const user = await request(`/users/${encodeURIComponent(id)}`);
    return { ok: true, user, source: 'api' };
  } catch {
    const localUsers = readLocalStorage('ls_users', SEED_USERS);
    const user = localUsers.find((u) => u.id === id) || null;
    return { ok: Boolean(user), user, source: 'fallback' };
  }
}

export async function updateUserViaApi(id, changes) {
  try {
    const updated = await request(`/users/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(changes),
    });
    return { ok: true, user: updated, source: 'api' };
  } catch {
    const localUsers = readLocalStorage('ls_users', SEED_USERS);
    let updatedUser = null;
    const nextUsers = localUsers.map((u) => {
      if (u.id !== id) return u;
      updatedUser = { ...u, ...changes };
      return updatedUser;
    });
    writeLocalStorage('ls_users', nextUsers);
    return { ok: true, user: updatedUser, source: 'fallback' };
  }
}

// ── Bookings REST API ──────────────────────────────────────────────────────
export async function fetchBookings() {
  try {
    const bookings = await request('/bookings?_sort=createdAt&_order=desc');
    return { ok: true, data: bookings, source: 'api' };
  } catch {
    return {
      ok: true,
      data: readLocalStorage('ls_bookings', SEED_BOOKINGS),
      source: 'fallback',
    };
  }
}

export async function createBookingViaApi(booking) {
  try {
    const created = await request('/bookings', {
      method: 'POST',
      body: JSON.stringify(booking),
    });
    return { ok: true, data: created, source: 'api' };
  } catch {
    return { ok: true, data: booking, source: 'fallback' };
  }
}

export async function updateBookingViaApi(id, changes) {
  try {
    const updated = await request(`/bookings/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(changes),
    });
    return { ok: true, data: updated, source: 'api' };
  } catch {
    return { ok: true, data: changes, source: 'fallback' };
  }
}

// ── Reviews REST API ───────────────────────────────────────────────────────
export async function fetchReviews() {
  try {
    const reviews = await request('/reviews?_sort=date&_order=desc');
    return { ok: true, data: reviews, source: 'api' };
  } catch {
    return {
      ok: true,
      data: readLocalStorage('ls_reviews', SEED_REVIEWS),
      source: 'fallback',
    };
  }
}

export async function createReviewViaApi(review) {
  try {
    const created = await request('/reviews', {
      method: 'POST',
      body: JSON.stringify(review),
    });
    return { ok: true, data: created, source: 'api' };
  } catch {
    return { ok: true, data: review, source: 'fallback' };
  }
}
