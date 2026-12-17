# Security Report — Portfolio 2.0

## 1. HTTP Security Headers (`vercel.json`)
All static routes and serverless endpoints inherit strict headers via `vercel.json`:
- `Content-Security-Policy`: Restricts scripts, styles, images, fonts, connections, frames (`frame-ancestors 'none'`), and form actions (`form-action 'self'`).
- `Strict-Transport-Security`: `max-age=63072000; includeSubDomains; preload`
- `X-Content-Type-Options`: `nosniff`
- `X-Frame-Options`: `DENY`
- `Referrer-Policy`: `strict-origin-when-cross-origin`
- `Permissions-Policy`: Disables camera, microphone, geolocation, and payment APIs.

## 2. Serverless API Hardening
- **`api/contact.js`:**
  - Enforces `POST` only and JSON content validation.
  - Rejects CR/LF header injection in name/subject/email fields.
  - Enforces strict field lengths, email format validation, and silent honeypot trapping.
  - Applies in-memory per-IP sliding-window rate limiting (`5` requests / 10 minutes per warm instance).
  - Never fabricates delivery success: returns HTTP `503` honestly when `RESEND_API_KEY` is unconfigured.
- **`api/assistant.js`:**
  - Enforces `POST` only, `500`-character prompt cap, prompt-injection pattern blocking, and private/unpublished data refusal.
  - Defaults cleanly to deterministic local retrieval (`mode: "local-retrieval"`). Optional OpenRouter calls execute only when `ENABLE_AI_ASSISTANT=true` and `OPENROUTER_API_KEY` are explicitly configured on the server.
  - No API keys or secrets are ever bundled into client JavaScript.

## 3. Secret & Repository Hygiene
- `.gitignore` excludes `.env`, `.env.local`, `.env.*.local`, `*.zip`, `dist/`, `.astro/`, and `/artifacts`.
- Only `.env.example` (containing placeholder variable names, zero real secrets) is committed.
- All tracked files on `feat/portfolio-v2` were scanned for secret patterns prior to commit (0 findings).
