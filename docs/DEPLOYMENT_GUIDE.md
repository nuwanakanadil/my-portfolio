# Deployment Guide — Portfolio 2.0

## Hosting Platform & Cost
- **Target Platform:** Vercel (Hobby Tier — **$0/month / LKR 0**).
- **Canonical Domain:** `https://www.nuwanakanadil-portfolio.me/`
- **Release Branch:** `feat/portfolio-v2` (branched from `main` @ `b611728`).

## Safe Preview & Production Rollout
1. **Push Feature Branch (Owner Action):**
   ```bash
   git push -u origin feat/portfolio-v2
   ```
2. **Verify Vercel Preview Deployment:**
   - Open the GitHub PR from `feat/portfolio-v2` → `main` so Vercel builds an isolated Preview URL.
   - Verify all routes, Dark/Light theme persistence, `Ctrl+K` Command Palette, Portfolio Assistant, Engineering Lab, and `/resume` print layout on the preview URL.
   - Test `/api/contact` on Preview using configured `RESEND_API_KEY` and `CONTACT_RECEIVER_EMAIL`.
   - Verify HTTP response headers (`CSP`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options`) via browser DevTools or `curl -I`.
3. **Production Cutover:**
   - Merge `feat/portfolio-v2` into `main` only after preview checks pass.
   - Vercel automatically deploys `main` to `https://www.nuwanakanadil-portfolio.me/`.

## Instant Rollback
- In Vercel Dashboard → Project → **Deployments**, select the previous `main` (`b611728`) production deployment and click **Promote to Production** (zero-downtime instant rollback), or `git revert` the merge commit on `main`.
