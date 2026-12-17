# Feature Matrix — Portfolio 2.0

| Area | Feature | Status | Location |
|---|---|---|---|
| Architecture | Astro 5 static output + React 19 Islands + Tailwind CSS 4 | Implemented & Verified | `astro.config.mjs`, `src/styles/global.css` |
| Branding & Themes | Dark (`#090C14`) & Light (`#F8FAFC`) modes, flash-free `nn_theme` persistence | Implemented & Verified | `src/layouts/BaseLayout.astro` |
| Typography | Self-hosted Space Grotesk, Inter, JetBrains Mono | Implemented & Verified | `src/styles/global.css` |
| Homepage | Hero, availability status, profile card, 3 pillars, featured case studies, 6-domain stack, timeline, curated GitHub repos, Founder & Lab spotlights, writing, CTA | Implemented & Verified | `src/pages/index.astro` |
| Case Studies | 8 verified projects with architecture, stack, contributions, screenshots, and honest status badges | Implemented & Verified | `src/data/projects.ts`, `src/pages/projects/[slug].astro` |
| Project Explorer | Client-side search, category filter, and tech stack filter | Implemented & Verified | `src/components/islands/ProjectExplorer.tsx` |
| Command Palette | `Ctrl+K` / `Cmd+K` quick navigation, project search, theme switch | Implemented & Verified | `src/components/islands/CommandPalette.tsx` |
| Knowledge Assistant | Grounded local retrieval with internal citations, prompt-injection & private-info guards, optional OpenRouter API | Implemented & Verified | `src/lib/assistant.ts`, `src/components/islands/PortfolioAssistant.tsx`, `api/assistant.js` |
| Engineering Lab | Sorting Algorithm Visualizer, Synthetic OLS Linear Regression SVG, allowlisted simulated Terminal | Implemented & Verified | `src/components/islands/EngineeringLab.tsx`, `src/pages/lab.astro` |
| Recruiter Résumé | Data-driven, print-ready HTML résumé with `Print / Save PDF` | Implemented & Verified | `src/pages/resume.astro` |
| Technical Writing | Astro Content Collections + 2 original engineering articles + RSS feed | Implemented & Verified | `src/content/blog/`, `src/pages/rss.xml.ts` |
| Contact & API | Validated inquiry form + hardened Resend serverless handler | Implemented & Verified (Local/Unit) | `src/components/islands/ContactForm.tsx`, `api/contact.js` |
| SEO & Discovery | Canonical tags, OpenGraph/Twitter meta, JSON-LD Person schema, `robots.txt`, `sitemap-index.xml`, `rss.xml` | Implemented & Verified | `src/layouts/BaseLayout.astro`, `public/robots.txt` |
| Accessibility | Skip-to-content link, semantic landmarks, keyboard navigation, reduced-motion CSS | Implemented & Verified | `src/layouts/BaseLayout.astro`, `src/styles/global.css` |
| CI/CD | GitHub Actions workflow (`typecheck`, `test`, `build`) | Implemented | `.github/workflows/ci.yml` |
