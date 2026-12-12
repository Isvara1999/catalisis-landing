# Catálisis – Landing

[![CI](https://github.com/Isvara1999/catalisis-landing/actions/workflows/ci.yml/badge.svg)](https://github.com/Isvara1999/catalisis-landing/actions/workflows/ci.yml)

Landing page de **Catálisis**, agencia de crecimiento e innovación para marcas con propósito: estrategia, contenido, automatización y dashboards para tomar decisiones simples.

**Sitio:** https://catalisis.netlify.app/

![Captura de la landing](docs/captura.png)

## Stack

React 19 · TypeScript · Vite · Tailwind CSS 4 · Motion (animaciones) · Phosphor Icons

## Cómo correrlo

```bash
npm install
npm run dev      # servidor de desarrollo en http://localhost:3000
npm run lint     # chequeo de tipos (tsc --noEmit)
npm test         # pruebas con Vitest + Testing Library
npm run build    # producción en dist/, con el HTML prerenderizado
npm run preview  # sirve el build de dist/ en local
```

## Estructura

```
src/
├── components/   # una sección por archivo (Navbar, Hero, About, Services, Process, Results, ...)
├── data/         # contenido y enlaces separados de la presentación
├── hooks/        # useTheme: tema claro/oscuro persistente
├── test/         # configuración de las pruebas
├── App.tsx       # composición de secciones
├── App.test.tsx  # pruebas de render, tema y enlaces
├── seo.ts        # JSON-LD y llms-full.txt, generados desde src/data/
├── motionFeatures.ts # funciones de animación cargadas bajo demanda (LazyMotion)
├── entry-server.tsx  # render a HTML para el prerender
├── main.tsx      # entrada del navegador (hidrata el HTML prerenderizado)
└── index.css     # tema y utilidades (Tailwind 4)
scripts/prerender.mjs   # inserta el HTML, el JSON-LD y genera llms-full.txt en dist/
netlify.toml            # build, caché y cabeceras de seguridad
```

## Calidad medida

Lighthouse sobre el sitio publicado (móvil, ventana de incógnito, diciembre de 2026, medido por la autora):

| Rendimiento | Mejores prácticas | SEO | Navegación agéntica |
|---|---|---|---|
| 99 | 100 | 100 | 3/3 |

Accesibilidad dio 95 por el contraste del violeta de marca en modo oscuro; se corrigió con el token `--color-accent` y está pendiente de volver a medirse con Lighthouse. Una comprobación propia del contraste de todo el texto visible da 0 fallos en ambos temas.

## Decisiones de diseño

- **Contenido separado de la UI.** Textos, servicios y casos viven en `src/data/`, así editar copy no toca los componentes.
- **HTML prerenderizado.** La app es una SPA, pero el build la renderiza a HTML (`react-dom/server`) y la inserta en `dist/index.html`. Quien no ejecuta JavaScript (rastreadores, lectores de IA, vistas previas de enlaces) recibe el contenido completo, y el navegador lo hidrata después. Si el HTML generado pierde una sección clave, el build falla.
- **Tema claro/oscuro.** El hook `useTheme` usa `useSyncExternalStore` sobre la clase `theme-dark` de `<html>`, lo que mantiene coherentes el HTML prerenderizado y la hidratación. Sin preferencia guardada usa `prefers-color-scheme`, y un script en `index.html` aplica el tema antes del primer render para evitar el destello.
- **Accesibilidad.** `aria-label` en controles, `alt` en imágenes, enlace "Saltar al contenido", foco visible, menú de pilares accesible por teclado y animaciones que respetan `prefers-reduced-motion` (`MotionConfig reducedMotion="user"`).
- **Rendimiento.**
  - Fuente Montserrat alojada en el propio sitio (`@fontsource-variable`): sin CSS externo que bloquee el render ni peticiones a terceros, y el navegador solo descarga el subconjunto que usa el texto.
  - Imágenes en WebP con alternativa JPG (`<picture>`), con `width` y `height` declarados (sin saltos de diseño) y carga diferida.
  - Las animaciones del hero son CSS puro y arrancan sin esperar al JavaScript; el resto usa `LazyMotion`, que descarga las funciones de animación (~14 kB comprimidos) después del primer render. El bundle inicial pesa ~102 kB comprimidos.
  - Sin animaciones infinitas en JavaScript: el resplandor del proceso anima solo al pasar el cursor, en CSS.
  - Para medir: ejecuta Lighthouse sobre el sitio publicado o sobre `npm run preview`, en una ventana de incógnito. Medirlo con `npm run dev` da resultados mucho peores porque ese servidor no minifica ni empaqueta.
- **Contraste en ambos temas.** El texto de acento usa el token `--color-accent`: el violeta de la marca en claro y una variante más clara en oscuro. Se comprobó el contraste de todo el texto visible en los dos temas (WCAG AA, 4.5:1; 3:1 para texto grande).
- **SEO y descubrimiento.** Metadatos Open Graph, `canonical`, `robots.txt`, `sitemap.xml` y `meta robots` con vistas previas amplias.
- **GEO (búsqueda con IA) y agentes.**
  - JSON-LD generado en el build desde `src/data/content.ts` (`Organization` con un `Offer` por servicio, `Person`, `WebSite`, `WebPage`), así los datos para máquinas no se desincronizan del contenido visible. No incluye el correo.
  - `llms.txt` (resumen) y `llms-full.txt` (contenido completo en Markdown, generado en el build). Aclaran que las cifras de resultados las reporta la propia agencia.
  - `robots.txt` permite de forma explícita a los agentes de IA que buscan o responden en tiempo real (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User).
  - Landmarks con nombre (`<nav aria-label>` y secciones con `aria-labelledby`), enlaces con texto descriptivo y HTML prerenderizado: el árbol de accesibilidad que lee un agente es el mismo que ve una persona con lector de pantalla.
  - El build falla si el JSON-LD o `llms-full.txt` exponen un correo electrónico.
- **Despliegue.** `netlify.toml` fija el comando de build, la carpeta de publicación, caché de un año para `/assets/*` (archivos con hash) y cabeceras de seguridad básicas.
- **Pruebas y CI.** GitHub Actions ejecuta chequeo de tipos, pruebas y build en cada push y pull request.

## Proyecto relacionado

[catalisis-recibos](https://github.com/Isvara1999/catalisis-recibos): generador de presupuestos, solicitudes de pago y recibos.

## Autora

Isvara Rojas Romero. Diseño y desarrollo de este repositorio.

[LinkedIn](https://www.linkedin.com/in/isvara-rojas-romero-53a20a298/) · [GitHub](https://github.com/Isvara1999)
