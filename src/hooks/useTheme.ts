import { useCallback, useSyncExternalStore } from 'react';

export type ThemeMode = 'dark' | 'light';

const STORAGE_KEY = 'peptidelab_theme_v1';
const DARK_META_COLOR = '#07090E';
const LIGHT_META_COLOR = '#FFFFFF';

const listeners = new Set<() => void>();

function readStoredTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

let currentTheme: ThemeMode = readStoredTheme();

export function applyThemeToDocument(theme: ThemeMode): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  root.dataset.theme = theme;

  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute(
      'content',
      theme === 'dark' ? DARK_META_COLOR : LIGHT_META_COLOR
    );
  }
}

// Ensure DOM matches stored state on module load
applyThemeToDocument(currentTheme);

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): ThemeMode {
  return currentTheme;
}

function getServerSnapshot(): ThemeMode {
  return 'dark';
}

export function setAppTheme(nextTheme: ThemeMode): void {
  if (currentTheme === nextTheme) return;
  currentTheme = nextTheme;
  try {
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  applyThemeToDocument(nextTheme);
  listeners.forEach((listener) => listener());
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setTheme = useCallback((next: ThemeMode) => {
    setAppTheme(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setAppTheme(currentTheme === 'dark' ? 'light' : 'dark');
  }, []);

  return {
    theme,
    isDark: theme === 'dark',
    isLight: theme === 'light',
    setTheme,
    toggleTheme,
  };
}
