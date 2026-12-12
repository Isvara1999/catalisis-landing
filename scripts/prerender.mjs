// Postproceso del build:
// 1. Inserta el HTML renderizado de la app dentro de dist/index.html (rastreadores y lectores
//    sin JavaScript reciben el contenido completo; el navegador lo hidrata, ver src/main.tsx).
// 2. Inserta los datos estructurados JSON-LD generados desde src/data/content.ts.
// 3. Escribe dist/llms-full.txt con el contenido completo en Markdown para modelos de lenguaje.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const indexPath = resolve('dist/index.html');
const serverEntry = resolve('dist-ssr/entry-server.js');
const ROOT_PLACEHOLDER = '<div id="root"></div>';
const JSON_LD_PLACEHOLDER = '<!--JSON_LD-->';

const template = await readFile(indexPath, 'utf8');
for (const placeholder of [ROOT_PLACEHOLDER, JSON_LD_PLACEHOLDER]) {
  if (!template.includes(placeholder)) {
    throw new Error(`No se encontró ${placeholder} en dist/index.html`);
  }
}

const { render, buildJsonLd, buildLlmsFull } = await import(pathToFileURL(serverEntry).href);
const appHtml = render();
const jsonLd = buildJsonLd();
const llmsFull = buildLlmsFull();

// Comprobaciones mínimas: si fallan, el build falla y el CI avisa.
for (const expected of ['Escalamos tu impacto', 'id="services"', 'id="contacto"']) {
  if (!appHtml.includes(expected)) {
    throw new Error(`El HTML prerenderizado no contiene: ${expected}`);
  }
}
if (!jsonLd['@graph']?.some((n) => n['@type'] === 'Organization')) {
  throw new Error('El JSON-LD no incluye la Organization');
}
if (/@[a-z0-9-]+\.[a-z]{2,}/i.test(JSON.stringify(jsonLd) + llmsFull)) {
  throw new Error('Se detectó un correo electrónico en los datos para IA; no debe publicarse en estático');
}

// "<" se escapa para que el JSON no pueda cerrar la etiqueta <script> antes de tiempo.
const jsonLdTag = `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`;

// Se usan funciones en replace para que los "$" del contenido no se interpreten como patrones.
const html = template
  .replace(ROOT_PLACEHOLDER, () => `<div id="root">${appHtml}</div>`)
  .replace(JSON_LD_PLACEHOLDER, () => jsonLdTag);

await writeFile(indexPath, html);
await writeFile(resolve('dist/llms-full.txt'), llmsFull);
await rm(resolve('dist-ssr'), { recursive: true, force: true });

console.log(
  `Prerender listo: ${(appHtml.length / 1024).toFixed(1)} kB de HTML, JSON-LD (${jsonLd['@graph'].length} nodos) y llms-full.txt (${(llmsFull.length / 1024).toFixed(1)} kB)`,
);
