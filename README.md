# Nuwanaka Nadil — Engineering Portfolio 2.0

Personal engineering portfolio for **Nuwanaka Nadil** — Software Engineering & Data Science undergraduate at SLIIT and Founder of Kivrenza Technologies.

- **Canonical Production Domain:** `https://www.nuwanakanadil-portfolio.me/`
- **Architecture:** Astro 5 (`output: 'static'`) + React 19 Islands + Tailwind CSS 4 + Strict TypeScript + Vercel Static/Serverless (`$0/month` Hobby tier)

## Quick Start

```bash
npm install
npm run dev
```

## Available Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start local Astro development server |
| `npm run typecheck` | Run strict `astro check` + TypeScript diagnostics |
| `npm run test` | Run Vitest unit and API security/contract tests |
| `npm run build` | Build static site (`dist/`), sitemap, and RSS feed |
| `npm run preview` | Preview built static output locally |
| `npm run sync:github` | Refresh curated public GitHub metadata cache (`src/data/github.json`) |

## Architecture Highlights

- **Static-First Multi-Page Routes:** `/`, `/about`, `/projects`, `/projects/[slug]`, `/experience`, `/skills`, `/founder`, `/research`, `/lab`, `/blog`, `/blog/[slug]`, `/resume`, `/contact`, `/privacy`, `/uses`, `/rss.xml`, `/sitemap-index.xml`, and custom `/404`.
- **Selective React Islands:** Interactive components (`CommandPalette`, `PortfolioAssistant`, `ProjectExplorer`, `EngineeringLab`, `ContactForm`) hydrate only when needed (`client:idle` / `client:visible`).
- **Centralized Content Layer:** Verified personal metadata in `src/data/profile.ts`, 8 engineering case studies in `src/data/projects.ts`, and Astro Content Collections for technical writing in `src/content/blog/`.
- **Hardened Vercel Serverless APIs:** `api/contact.js` (Resend integration with honeypot, IP rate limiting, header-injection guards, and honest 503 when unconfigured) and `api/assistant.js` (deterministic local-retrieval default with optional OpenRouter integration).
- **Security Headers:** Strict CSP, HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy` configured in `vercel.json`.

## Documentation

- [`docs/PORTFOLIO_V2_AUDIT.md`](docs/PORTFOLIO_V2_AUDIT.md) — Baseline audit of Portfolio 1.0
- [`docs/ARCHITECTURE_DECISION.md`](docs/ARCHITECTURE_DECISION.md) — Framework and architecture decision record
- [`docs/FEATURE_MATRIX.md`](docs/FEATURE_MATRIX.md) — Implemented features and route inventory
- [`docs/SECURITY_REPORT.md`](docs/SECURITY_REPORT.md) — Security headers, API hardening, and secret hygiene
- [`docs/PERFORMANCE_REPORT.md`](docs/PERFORMANCE_REPORT.md) — Measured build & bundle telemetry
- [`docs/TEST_REPORT.md`](docs/TEST_REPORT.md) — Automated unit, build, and Playwright verification results
- [`docs/DEPLOYMENT_GUIDE.md`](docs/DEPLOYMENT_GUIDE.md) — Safe Vercel deployment & rollback runbook
- [`docs/ENVIRONMENT_VARIABLES.md`](docs/ENVIRONMENT_VARIABLES.md) — Environment variable reference
- [`docs/REMAINING_TASKS.md`](docs/REMAINING_TASKS.md) — Owner-authorized post-RC actions
