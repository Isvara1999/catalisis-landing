import { useCallback, useEffect, useSyncExternalStore } from 'react';

const STORAGE_KEY = 'theme';
const DARK_CLASS = 'theme-dark';

// La fuente de verdad es la clase en <html>. Un script en index.html la aplica antes del
// primer render; así el HTML prerenderizado y el cliente coinciden al hidratar.
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const getSnapshot = () => document.documentElement.classList.contains(DARK_CLASS);
const getServerSnapshot = () => false;

/** Preferencia guardada; si no hay, la del sistema (prefers-color-scheme). */
function readPreference(): boolean {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  } catch {
    return false;
  }
}

function applyTheme(dark: boolean) {
  document.documentElement.classList.toggle(DARK_CLASS, dark);
  emit();
}

export function useTheme() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Si el script inicial no corrió (por ejemplo en pruebas), se aplica la preferencia aquí.
  useEffect(() => {
    const preferred = readPreference();
    if (preferred !== getSnapshot()) applyTheme(preferred);
  }, []);

  // Solo se guarda cuando la persona elige explícitamente un tema.
  const toggleTheme = useCallback(() => {
    const next = !getSnapshot();
    applyTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light');
    } catch {
      /* almacenamiento no disponible: se ignora */
    }
  }, []);

  return { isDark, toggleTheme };
}
