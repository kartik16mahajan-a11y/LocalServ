import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const ThemeContext = createContext(null);
const STORAGE_KEY = 'ls_theme';

function getSystemTheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readStoredTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch {
    return null;
  }
}

function syncDocumentTheme(override) {
  if (typeof document === 'undefined') return;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', override || 'light dark');
  }
  if (override) {
    document.documentElement.dataset.theme = override;
  } else {
    delete document.documentElement.dataset.theme;
  }
}

export function ThemeProvider({ children }) {
  const [override, setOverride] = useState(() => readStoredTheme());
  const [systemTheme, setSystemTheme] = useState(() => getSystemTheme());

  const resolvedTheme = override || systemTheme;

  useEffect(() => {
    syncDocumentTheme(override);
  }, [override]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = (e) => {
      setSystemTheme(e.matches ? 'dark' : 'light');
    };
    media.addEventListener('change', handleMediaChange);

    const handleStorage = (e) => {
      if (e.key === STORAGE_KEY) {
        setOverride(e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : null);
      }
    };
    window.addEventListener('storage', handleStorage);

    return () => {
      media.removeEventListener('change', handleMediaChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const currentRendered = override || getSystemTheme();
    const target = currentRendered === 'dark' ? 'light' : 'dark';
    const currentSystem = getSystemTheme();

    // Per Modern Web Guidance dark-mode-toggle:
    // If target matches current OS preference, remove override so OS changes apply again.
    if (target === currentSystem) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore storage errors
      }
      setOverride(null);
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // ignore storage errors
      }
      setOverride(target);
    }
  }, [override]);

  return (
    <ThemeContext.Provider value={{ theme: resolvedTheme, override, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  return useContext(ThemeContext);
}
