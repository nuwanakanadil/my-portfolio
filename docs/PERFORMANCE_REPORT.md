# Performance Report — Portfolio 2.0

## 1. Architectural Performance Strategy
- **Static-First HTML:** All 24 pages are pre-rendered to static HTML at build time (`output: 'static'`), eliminating client-side boot latency for content routes.
- **Zero-JS Content Routes:** Pure informational routes (`/about`, `/experience`, `/skills`, `/founder`, `/research`, `/uses`, `/privacy`, `/blog/*`, `/resume`) hydrate only the deferred global utilities (`CommandPalette` and `PortfolioAssistant` via `client:idle`).
- **Self-Hosted Fonts:** `Space Grotesk`, `Inter`, and `JetBrains Mono` are bundled locally via `@fontsource`, eliminating third-party Google Fonts network round-trips and layout shift.

## 2. Measured Production Build Artifacts (`npm run build`)
Measured directly from `astro build` on `feat/portfolio-v2`:

| Asset | Raw Size | Gzip Size | Hydration Scope |
|---|---:|---:|---|
| `client.C5RI7xnT.js` (React 19 runtime) | 215.57 kB | 67.09 kB | Shared lazy chunk (`client:idle` / `client:visible`) |
| `PortfolioAssistant.*.js` | 30.76 kB | 11.06 kB | Global (`client:idle`) |
| `EngineeringLab.*.js` | 9.94 kB | 3.44 kB | `/lab` only (`client:visible`) |
| `CommandPalette.*.js` | 6.18 kB | 2.29 kB | Global (`client:idle`) |
| `ContactForm.*.js` | 6.05 kB | 2.09 kB | `/contact` only (`client:visible`) |
| `ProjectExplorer.*.js` | 4.61 kB | 1.70 kB | `/projects` only (`client:visible`) |
| Lucide icon chunks (total) | 4.03 kB | 2.08 kB | Tree-shaken per island |
| Total static build time | — | — | `4.85s – 5.77s` (24 pages + sitemap + RSS) |

## 3. Notes on Lighthouse / Core Web Vitals
- Lighthouse CLI was not executed in this local run, so no Lighthouse scores are claimed here.
- After preview deployment on Vercel, run PageSpeed Insights / Lighthouse against the preview URL to record live LCP, INP, and CLS metrics.
