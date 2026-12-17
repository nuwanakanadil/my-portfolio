# Remaining Owner Tasks (Post-Release Candidate)

The `feat/portfolio-v2` release candidate is built, unit-tested, and visually verified locally. The following actions require owner authorization, credentials, or external account access:

1. **Push `feat/portfolio-v2` and Open a Preview PR:**
   - Deliberately not pushed or merged to `main` so production (`https://www.nuwanakanadil-portfolio.me/`) remains untouched until you review the release candidate.
2. **Verify Vercel Environment Variables for Live Contact Delivery:**
   - Confirm `RESEND_API_KEY`, `CONTACT_RECEIVER_EMAIL`, and `CONTACT_FROM_EMAIL` in Vercel Settings, then send one live test inquiry on the Vercel Preview deployment.
3. **Optional — Publish Static PDF Résumé:**
   - `/resume` already renders a print-ready HTML résumé with `Print / Save PDF`. If you also want a static downloadable `public/Nuwanaka-Nadil-Resume.pdf`, export it from `/resume` or add your curated PDF.
4. **Optional — Run Live Lighthouse / PageSpeed Insights:**
   - Run PageSpeed Insights against the Vercel Preview URL to capture production LCP, INP, CLS, and Accessibility scores.
5. **Optional — Refresh GitHub Cache:**
   - Run `npm run sync:github` whenever you publish new public repositories you want reflected in `src/data/github.json`.
