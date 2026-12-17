# Portfolio V2.0 — Mandatory Initial Audit

**Audited Repository:** `D:\Nuwanaka\my-portfolio\my-portfolio` (`origin`: `https://github.com/nuwanakanadil/my-portfolio.git`, `main` @ `b611728`)  
**Upgrade Branch:** `feat/portfolio-v2` (main untouched)  
**Production Domain:** `https://www.nuwanakanadil-portfolio.me/`  
**Audit Date:** 2026-12-17

## 1. Baseline Architecture & Dependencies
- **Framework:** Single-page **React `18.3.1`** + **Vite `5.2.0`** + **TypeScript `5.5.4`** + **Tailwind CSS `3.4.17`** + **Framer Motion `11.5.4`** + **Lucide React `0.522.0`** (`package.json` template name: `magic-patterns-vite-template`).
- **Serverless APIs (Vercel):**
  - `api/contact.js`: Resend (`^6.12.3`) email delivery (`onboarding@resend.dev` fallback), basic email regex validation, no honeypot or rate-limit guard, no inquiry category/company fields.
  - `api/portfolio-ai.js`: OpenRouter proxy (`openrouter/free`), hard-fails with HTTP 500 when `OPENROUTER_API_KEY` is missing, no local retrieval fallback, no message length limit or prompt-injection guard.
  - `api/github-projects.js`: Runtime GitHub API fetcher with `config/github-allowlist.json` & `config/github-repo-overrides.json` fallbacks.
- **Public Assets Preserved:** Real portrait (`public/my-photo.jpg`), favicons (`favicon.ico`, `favicon-*.png`, `apple-touch-icon.png`), and 96+ real screenshots across `public/projects/` (`mediconnect/`, `2ys2/` [MealMatrix], `pdf-site/` [Filey], `demo/` [ReWear], `bidmaster/`, `trip-vista/`).
- **Untracked Artifacts:** 3 large `.zip` archives (`public/projects/demo.zip`, `mediconnect.zip`, `pdf-site.zip`) left untouched on disk and excluded via `.gitignore`.
- **Environment Variables:** `.env.local` exists locally (never read or exposed); `.env.example` documents `PORT`, `OPENROUTER_API_KEY`, `RESEND_API_KEY`, `CONTACT_EMAIL`.

## 2. Verified Baseline Limitations
1. **Single-Page SPA SEO & Performance:** Client-side rendered SPA with heavy Framer Motion bundle on initial load, single `<title>`, no XML sitemap, no `robots.txt`, no JSON-LD structured data, and no crawlable per-project case study URLs (`/projects/[slug]`).
2. **Dark-Only Theme & Generic Template Styling:** No Light/System mode, no semantic design tokens, no `Ctrl+K` command palette, no site-wide search, and no dedicated `/resume`, `/founder`, `/lab`, `/blog`, or `/privacy` routes.
3. **Assistant Dependency Failure:** Without `OPENROUTER_API_KEY`, `/api/portfolio-ai` returns 500 instead of operating gracefully with a grounded local retrieval assistant.
4. **Missing Automated Testing & CI:** Zero unit tests, zero E2E tests, zero accessibility audits, and no `.github/workflows/ci.yml`.
5. **Security Gaps:** No `vercel.json` security headers (CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy), no contact honeypot or length/header-injection hardening, and no assistant prompt-injection or payload-size bounds.
