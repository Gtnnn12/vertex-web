# Vertex — Official Web

Sitio web oficial de Vertex. Proyecto **independiente** de la aplicación principal.

## Stack

- **Vite 6** + **React 19** + **TypeScript**
- **Tailwind CSS v4** (con `@theme` para tokens)
- **Framer Motion** (animaciones de viewport, parallax, microinteracciones)
- **Lenis** (smooth scroll)
- **React Router 7** (rutas: `/`, `/download`, `/roadmap`, `/changelog`, `/docs`)

## Comandos

```bash
npm install
npm run dev      # http://127.0.0.1:5173  (hot reload)
npm run build
npm run preview
npm run typecheck
```

## Estructura

```
src/
├─ components/
│  ├─ layout/      → Nav, futuras shells
│  ├─ sections/    → Hero, FeatureGrid, Footer
│  ├─ system/      → SmoothScroll, Reveal
│  └─ ui/          → Button, Pill, primitivos
├─ pages/          → Home (futuras: Download, Roadmap, Changelog, Docs)
├─ styles/globals.css   → tokens, base, utilities
├─ App.tsx
└─ main.tsx
```

Toda la web está diseñada en **monocromo** (negro / blanco / grises) con espacio
negativo generoso. Sin partículas, sin neones, sin gradientes chillones.
