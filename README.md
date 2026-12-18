# Apptomate website

Marketing site for Apptomate, built with **Vite + React 19** and animated with free
[React Bits](https://reactbits.dev) components, GSAP and Lenis.

## Requirements

- Node.js 20.19 or newer (22 recommended, see `.nvmrc`)
- pnpm (`corepack enable` or `npm i -g pnpm`)

## Getting started

```bash
pnpm install
pnpm dev          # http://localhost:5173
```

## Scripts

| Command               | What it does                                                                      |
| --------------------- | --------------------------------------------------------------------------------- |
| `pnpm dev`            | Development server with hot reload                                                |
| `pnpm build`          | Production build in `dist/` (hashed JS/CSS/fonts/images, each page its own chunk) |
| `pnpm preview`        | Serves `dist/` at http://localhost:4173 to check the production build             |
| `pnpm build:single`   | One self-contained `dist-single/index.html` for client review (open by double-click) |
| `pnpm preview:single` | Serves `dist-single/`                                                             |
| `pnpm lint`           | ESLint (React hooks + fast-refresh rules)                                         |

`dist/` can be uploaded to any static host (Netlify, Vercel, S3, nginx, …). Asset paths are
relative and routing is hash-based (`/#/about`), so no server rewrites are needed.

## Project structure

```
index.html              HTML entry
vite.config.js          build modes: default (dist/) and single (dist-single/)
eslint.config.js
src/
  main.jsx              mounts <App /> (StrictMode)
  App.jsx               layout, smooth scroll, routes (pages are lazy-loaded)
  lib/                  router, route hook, content loader, small helpers
  content/              all site copy (content.json, legal.json)
  pages/                one file per page
  components/           shared sections and UI (header, footer, heroes, section layouts)
  rb/                   React Bits components, copied as published (not linted)
  styles/app.css        design tokens and all site styles
  assets/clients/       client logos
```

## Notes

- **Copy** lives in `src/content/*.json`; pages read from it, so text edits rarely need code changes.
- **Forms** (Contact, Careers) are simulated: they validate and show the thank-you message but send
  nothing. Connect a real endpoint in `src/pages/Forms.jsx` before going live.
- **Images** load from Unsplash URLs. The team portraits on the About page are placeholders until
  real headshots are supplied.
- **Motion** respects the visitor's "reduce motion" setting; WebGL backgrounds pause when off-screen.
