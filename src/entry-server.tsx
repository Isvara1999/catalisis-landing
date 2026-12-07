import { renderToString } from 'react-dom/server';
import App from './App.tsx';

/** Genera el HTML de la página; lo usa scripts/prerender.mjs durante el build. */
export function render(): string {
  return renderToString(<App />);
}
