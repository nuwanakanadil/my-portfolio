# Changelog

## [2.0.0-rc.1] - 2026-12-17

### Added
- Migrated from single-page Vite/React SPA to **Astro 5 static-first architecture** with **React 19 islands** and **Tailwind CSS 4** (`@tailwindcss/vite`).
- Added self-hosted variable fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`) via `@fontsource`.
- Added 24 pre-rendered routes including dedicated engineering case studies (`/projects/[slug]`), `/experience`, `/skills`, `/founder`, `/research`, `/lab`, `/blog`, `/blog/[slug]`, `/resume` (Recruiter Mode + Print/Save PDF), `/uses`, `/privacy`, `/rss.xml`, `/sitemap-index.xml`, and custom `/404`.
- Added **Command Palette (`Ctrl+K` / `Cmd+K`)** for instant navigation, search, and theme switching.
- Added **Portfolio Knowledge Assistant 2.0** (`src/lib/assistant.ts` + `api/assistant.js`) with grounded local retrieval, internal source citations, prompt-injection defense, and unpublished-data refusal.
- Added **Engineering Lab** (`/lab`) with interactive Sorting Algorithm Visualizer, Synthetic OLS Linear Regression Explorer, and allowlisted simulated Developer Terminal.
- Added flash-free Dark (`#090C14`) & Light (`#F8FAFC`) theme system with `localStorage` (`nn_theme`) persistence.
- Added Vitest unit/API test suite (`tests/unit/portfolio.test.ts`) and GitHub Actions CI workflow (`.github/workflows/ci.yml`).
- Hardened `vercel.json` with production security headers (CSP, HSTS, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).

### Security
- Hardened `api/contact.js` with strict payload validation, header-injection guards, honeypot handling, per-IP rate limiting, and honest `503` reporting when `RESEND_API_KEY` is absent.
- Preserved `.env.local` and raw `.zip` archives outside version control via `.gitignore`.
