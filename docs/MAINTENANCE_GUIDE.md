# Portfolio Maintenance Guide (`docs/MAINTENANCE_GUIDE.md`)

All commercial data, pricing, links, and site settings are centralized in typed TypeScript files so updates take seconds with zero database or CMS costs.

---

## 1. Update Services, Starting Prices & Fiverr Links
Edit `src/data/services.ts`:
- **Fiverr Profile & Gig URLs:** Update `fiverrLinks.profile` or `fiverrLinks.gigs.*`.
- **Services & Pricing:** Edit any entry in `services[]` (`title`, `description`, `problemsSolved`, `deliverables`, `startingPriceUsd`, `priceLabel`, `scopeNote`, `fiverrUrl`, `featuredOnHome`).
- **Project Estimator Rules:** If Fiverr starter prices change, update the matching `Starting at $...` labels in `src/components/islands/ProjectEstimator.tsx` (`calculateProjectEstimate`) and run `npm test`.
- **Process & FAQs:** Update `developmentProcess[]` or `faqs[]` in `src/data/services.ts`.

## 2. Add Real Verified Testimonials
Edit `src/data/services.ts` → `testimonials[]`:
- While `testimonials` is empty (`[]`), `src/components/TestimonialsSection.astro` stays completely hidden.
- Add genuine client quotes with `{ id, quote, author, role, company, project, verifiedSource }` to display the section automatically.

## 3. Update Availability, Contact Details & Kivrenza URL
Edit `src/data/profile.ts`:
- **Availability Badge:** Toggle `profile.availability.showBadge` (`true` / `false`) or edit `status`, `remoteNote`, and `details`.
- **Contact Details:** Update `profile.phone`, `profile.phoneHref` (`+94...`), `profile.email`, and `profile.businessEmail`.
- **Kivrenza Website URL:** Update `profile.socials.kivrenza` and `profile.founder.website` in `src/data/profile.ts` when you connect a custom domain.
- **Google Search Console & Bing Verification:** Add your free meta verification tokens to `profile.siteVerification.google` and `profile.siteVerification.bing`.
- **Opt-In Free Analytics:** Set `profile.analytics.provider` to `'plausible'` or `'umami'` along with `scriptUrl` (and `websiteId` for Umami). Leave as `'none'` for zero external scripts.

## 4. Add or Edit Portfolio Projects
Edit `src/data/projects.ts`:
- Add screenshots under `public/projects/<slug>/`.
- Add a new `ProjectCaseStudy` entry with `projectType` (`Founder Product`, `Personal Project`, or `Academic Group Project`), `commercialCapabilities`, `businessValue`, `recommendedService`, `coverImage`, and `gallery`.
- Case study routes (`/projects/<slug>`), `ProjectExplorer`, `CommandPalette`, and the Portfolio Knowledge Assistant update automatically.

## 5. Regenerate the 1200×630 Branded Social Preview Image
If you update your portrait or featured screenshots, run:
```sh
node scripts/generate-og-image.mjs
```
This regenerates `public/og-image.png` locally at $0 cost.

## 6. Validate Before Deploying
```sh
npm run typecheck
npm test
npm run build
```
