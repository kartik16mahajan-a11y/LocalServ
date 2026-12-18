import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { SEED_USERS } from '../data/seedData';
import {
  loginViaApi,
  signupViaApi,
  fetchUserById,
  updateUserViaApi,
} from '../api/localservApi';

// Context API (global state): who is logged in, and the login/signup popup.
// Integrates with the JSON Web Server REST API (with localStorage fallback when offline).
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [users, setUsers] = useLocalStorage('ls_users', SEED_USERS);
  const [sessionId, setSessionId] = useLocalStorage('ls_session', null);
  const [authModal, setAuthModal] = useState({ open: false, mode: 'login', role: 'user' });
  const [authLoading, setAuthLoading] = useState(false);

  const currentUser = users.find((u) => u.id === sessionId) || null;

  // Sync active session user from REST API on initial load
  useEffect(() => {
    if (!sessionId) return;
    let cancelled = false;
    fetchUserById(sessionId).then((res) => {
      if (cancelled || !res.ok || !res.user) return;
      setUsers((prev) => {
        const exists = prev.some((u) => u.id === res.user.id);
        return exists
          ? prev.map((u) => (u.id === res.user.id ? res.user : u))
          : [...prev, res.user];
      });
    });
    return () => {
      cancelled = true;
    };
  }, [sessionId, setUsers]);

  // Saved services (heart button). Stored per account as user.favourites = ['electrician', ...].
  const favouriteIds = Array.isArray(currentUser?.favourites)
    ? [...new Set(currentUser.favourites.filter((id) => typeof id === 'string'))]
    : [];

  const openAuth = useCallback((mode = 'login', role = 'user') => {
    setAuthModal({ open: true, mode, role });
  }, []);

  const closeAuth = useCallback(() => {
    setAuthModal((prev) => ({ ...prev, open: false }));
  }, []);

  const upsertLocalUser = useCallback(
    (user) => {
      setUsers((prev) => {
        const exists = prev.some((u) => u.id === user.id);
        return exists ? prev.map((u) => (u.id === user.id ? user : u)) : [...prev, user];
      });
    },
    [setUsers]
  );

  // Each function returns Promise<{ ok: true, user, source } | { ok: false, error }>
  const signup = async (data, servicesList) => {
    setAuthLoading(true);
    try {
      const result = await signupViaApi(data, servicesList);
      if (!result.ok) return result;
      upsertLocalUser(result.user);
      setSessionId(result.user.id);
      return result;
    } finally {
      setAuthLoading(false);
    }
  };

  const login = async (email, password, role) => {
    setAuthLoading(true);
    try {
      const result = await loginViaApi(email, password, role);
      if (!result.ok) return result;
      upsertLocalUser(result.user);
      setSessionId(result.user.id);
      return result;
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = useCallback(() => setSessionId(null), [setSessionId]);

  // Update fields of the logged-in user locally and on the REST API
  const updateUser = useCallback(
    async (changes) => {
      if (!sessionId) return;
      setUsers((prev) => prev.map((u) => (u.id === sessionId ? { ...u, ...changes } : u)));
      await updateUserViaApi(sessionId, changes);
    },
    [sessionId, setUsers]
  );

  // Save / unsave a service by its id
  const toggleFavourite = useCallback(
    (serviceId) => {
      if (!sessionId) return;
      let nextFavourites = [];
      setUsers((prev) =>
        prev.map((u) => {
          if (u.id !== sessionId) return u;
          const saved = Array.isArray(u.favourites)
            ? u.favourites.filter((id) => typeof id === 'string')
            : [];
          nextFavourites = saved.includes(serviceId)
            ? saved.filter((id) => id !== serviceId)
            : [...new Set([...saved, serviceId])];
          return { ...u, favourites: nextFavourites };
        })
      );
      updateUserViaApi(sessionId, { favourites: nextFavourites });
    },
    [sessionId, setUsers]
  );

  const value = {
    currentUser,
    favouriteIds,
    toggleFavourite,
    authModal,
    authLoading,
    openAuth,
    closeAuth,
    signup,
    login,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}
