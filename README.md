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
npm run build    # versión de producción en dist/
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
└── index.css     # tema y utilidades (Tailwind 4)
```

## Decisiones de diseño

- **Contenido separado de la UI.** Textos, servicios y casos viven en `src/data/`, así editar copy no toca los componentes.
- **Tema claro/oscuro.** El hook `useTheme` alterna la clase `theme-dark` en `<html>`. Sin preferencia guardada usa `prefers-color-scheme`, y un script en `index.html` aplica el tema antes del primer render para evitar el destello.
- **Accesibilidad.** `aria-label` en controles, `alt` en imágenes, enlace "Saltar al contenido", foco visible, menú de pilares accesible por teclado y animaciones que respetan `prefers-reduced-motion` (`MotionConfig reducedMotion="user"`).
- **Rendimiento.** Imágenes servidas localmente con dimensiones declaradas (sin saltos de diseño), carga diferida, fuente con `preconnect` y `display=swap`, y un solo bundle de ~127 kB comprimido.
- **SEO.** Metadatos Open Graph, `canonical`, `robots.txt` y `sitemap.xml`.
- **Pruebas y CI.** GitHub Actions ejecuta chequeo de tipos, pruebas y build en cada push y pull request.

## Proyecto relacionado

[catalisis-recibos](https://github.com/Isvara1999/catalisis-recibos): generador de presupuestos, solicitudes de pago y recibos.

## Autora

Isvara Rojas Romero
