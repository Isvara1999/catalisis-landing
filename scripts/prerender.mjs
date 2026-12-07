// Inserta el HTML renderizado de la app dentro de dist/index.html.
// Así rastreadores y lectores sin JavaScript reciben el contenido completo,
// y el navegador lo hidrata después (ver src/main.tsx).
import { readFile, writeFile, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const indexPath = resolve('dist/index.html');
const serverEntry = resolve('dist-ssr/entry-server.js');
const PLACEHOLDER = '<div id="root"></div>';

const template = await readFile(indexPath, 'utf8');
if (!template.includes(PLACEHOLDER)) {
  throw new Error(`No se encontró ${PLACEHOLDER} en dist/index.html`);
}

const { render } = await import(pathToFileURL(serverEntry).href);
const appHtml = render();

// Comprobaciones mínimas: si fallan, el build falla y el CI avisa.
for (const expected of ['Escalamos tu impacto', 'id="services"', 'id="contacto"']) {
  if (!appHtml.includes(expected)) {
    throw new Error(`El HTML prerenderizado no contiene: ${expected}`);
  }
}

// Se usa una función para que los "$" del HTML no se interpreten como patrones de reemplazo.
await writeFile(indexPath, template.replace(PLACEHOLDER, () => `<div id="root">${appHtml}</div>`));
await rm(resolve('dist-ssr'), { recursive: true, force: true });

console.log(`Prerender listo: ${(appHtml.length / 1024).toFixed(1)} kB de HTML insertados en dist/index.html`);
