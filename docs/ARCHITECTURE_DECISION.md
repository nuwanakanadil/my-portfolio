# Architecture Decision Record — Portfolio 2.0

**Status:** Accepted (2026-12-17)  
**Target Architecture:** **Astro 5 (Static-First) + React 19 Islands + Tailwind CSS 4 (`@tailwindcss/vite`) + Strict TypeScript + Vercel Static/Serverless**

## Comparison Matrix

| Criterion | Astro 5 + React Islands (Selected) | Next.js (App Router) | React 19 + Vite SPA | SvelteKit |
|---|---|---|---|---|
| **Initial JS & LCP Performance** | **Best** (0 KB JS on static pages; islands hydrate only on interaction) | Medium (React hydration overhead on all pages) | Lower (full SPA bundle before content) | High |
| **Technical SEO & Crawlability** | **Native static HTML** per route, sitemap, RSS, JSON-LD | Strong (SSR/SSG) | Weak without prerender | Strong |
| **Interactivity (Lab, Assistant, Command Palette)** | **React islands (`client:idle` / `client:visible`)** | Native React | Native React | Svelte rewrite required |
| **Hosting Compatibility & Cost** | **Vercel Hobby ($0)** static output + native `api/*.js` serverless functions | Vercel Hobby ($0) | Vercel Hobby ($0) | Vercel Hobby ($0) |
| **Security Surface** | Minimal static attack surface + hardened `/api/contact` & `/api/assistant` | Larger server runtime surface | Minimal static + `/api/*` | Small |
| **Maintenance & Content Ergonomics** | **Astro Content Collections** + typed `src/data/` + Markdown/MDX blog | MDX plugins required | Manual routing/bundling | Good |

## Decision
1. **Adopt Astro 5 (`output: 'static'`) + `@astrojs/react` + Tailwind CSS 4 (`@tailwindcss/vite`) + `@astrojs/sitemap` + `@astrojs/rss`:** Delivers sub-100 KB initial homepage JS, zero-JS static HTML for recruiters/crawlers, and crisp React islands ONLY for interactive controls (Command Palette, Portfolio Assistant 2.0, Engineering Lab demos, Project filter/search, and Contact form).
2. **Retain Vercel Hosting & Preserve `https://www.nuwanakanadil-portfolio.me/`:** Vercel natively serves Astro's `dist/` static build AND executes `api/contact.js` and `api/assistant.js` serverless functions at **$0/month** on the Hobby tier with zero DNS migration risk.
3. **Zero Mandatory Paid Services:** Portfolio Assistant 2.0 defaults to a grounded local retrieval engine (zero API key required), with optional server-side OpenRouter LLM mode only when `OPENROUTER_API_KEY` + `ENABLE_AI_ASSISTANT=true` are configured. GitHub repository data uses build-time / cached static JSON with graceful offline fallback.
