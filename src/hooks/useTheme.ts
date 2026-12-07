import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'theme';

/** Preferencia guardada; si no hay, la del sistema (prefers-color-scheme). */
function readInitialTheme(): boolean {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  } catch {
    return false;
  }
}

export function useTheme() {
  const [isDark, setIsDark] = useState<boolean>(readInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle('theme-dark', isDark);
  }, [isDark]);

  // Solo se guarda cuando la persona elige explícitamente un tema.
  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light');
      } catch {
        /* almacenamiento no disponible: se ignora */
      }
      return next;
    });
  }, []);

  return { isDark, toggleTheme };
}
