# Test & Verification Report — Portfolio 2.0

Executed against `feat/portfolio-v2` in `D:\Nuwanaka\my-portfolio\my-portfolio` (Node `v24.16.0`, npm `10.9.4`).

## 1. Static Analysis & Typechecking (`npm run typecheck`)
- Command: `astro check`
- Result: **PASS** — `29` files checked, **0 errors, 0 warnings, 0 hints**.

## 2. Unit & Serverless API Tests (`npm run test`)
- Command: `vitest run` (`tests/unit/portfolio.test.ts`)
- Result: **PASS** — **7 / 7 tests passed** (`6ms`):
  1. Unique project slugs and non-empty verified metadata.
  2. Grounded Portfolio Knowledge Assistant answers with internal source citations.
  3. Prompt injection attempt blocking.
  4. Honest refusal for private/unpublished personal questions (no fabrication).
  5. `api/contact.js` payload validation and silent honeypot handling.
  6. `api/contact.js` honest HTTP `503` when `RESEND_API_KEY` is unconfigured.
  7. `api/assistant.js` deterministic `local-retrieval` default when external AI is disabled.

## 3. Production Build (`npm run build`)
- Command: `astro build`
- Result: **PASS** — **24 static pages** + `sitemap-index.xml` + `rss.xml` built cleanly (`exit 0`).

## 4. Playwright Headless Chromium E2E & Responsive QA
Executed against `astro preview --host 127.0.0.1 --port 4321`:
- **Route HTTP Verification:** **19 / 19 routes returned HTTP 200** (`/`, `/about`, `/projects`, `/projects/kivrenza-flow`, `/projects/mealmatrix`, `/projects/mediconnect`, `/experience`, `/skills`, `/founder`, `/research`, `/lab`, `/blog`, `/blog/static-first-astro-islands`, `/resume`, `/contact`, `/privacy`, `/uses`, `/rss.xml`, `/sitemap-index.xml`).
- **Custom 404 Verification:** `/nonexistent-route-verify` returned **HTTP 404** with the custom 404 page rendered.
- **Responsive Overflow Audit (`375px`, `768px`, `1440px` across 6 key routes):** **18 / 18 checks passed** with `scrollWidth === clientWidth` (`hasOverflow: false`).
- **Runtime Stability:** **0 uncaught page errors**, **0 failed asset requests**.
- **Interactive Controls Verified:**
  - Dark/Light theme toggle (`#theme-toggle`): toggled `dark → light` and persisted `light` across full page reload.
  - Command Palette (`Ctrl+K`): opened cleanly and matched `MealMatrix`.
  - Portfolio Knowledge Assistant: opened, answered a MealMatrix question, and rendered clickable `/projects/mealmatrix` citation.
  - Project Explorer: live search filtering narrowed visible project cards accurately.
- **Visual Inspection:** Reviewed screenshots in `artifacts/portfolio-v2-screenshots/` (`home-dark-1440.png`, `home-light-1440.png`, `home-mobile-375.png`, `projects-dark-1440.png`, `lab-dark-1440.png`, `resume-light-1440.png`), caught and fixed a literal `$R^2$` string in `EngineeringLab.tsx` (`→ R²`), and rebuilt cleanly.

## 5. Not Executed Locally (Deferred to Vercel Preview)
- Live Resend email delivery (requires server-side `RESEND_API_KEY` on Vercel Preview).
- Live Lighthouse / PageSpeed Insights audit on the deployed Vercel Preview URL.
