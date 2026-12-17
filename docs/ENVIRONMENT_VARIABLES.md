# Environment Variables Reference

Configure these in **Vercel Project Settings → Environment Variables** (never commit real values to Git).

| Variable | Required | Default | Purpose |
|---|---|---|---|
| `RESEND_API_KEY` | For live contact emails | *(unset)* | Resend API key used by `api/contact.js`. When unset, the endpoint honestly returns HTTP `503`. |
| `CONTACT_RECEIVER_EMAIL` | Recommended | `nuwanakanadil123@gmail.com` | Destination inbox for contact form submissions. |
| `CONTACT_FROM_EMAIL` | Recommended | `onboarding@resend.dev` | Verified sender address in Resend (use a verified custom domain sender when ready). |
| `ENABLE_AI_ASSISTANT` | Optional | `false` | Set to `true` only if you want `api/assistant.js` to call an external LLM. Otherwise it runs 100% deterministically at `$0`. |
| `OPENROUTER_API_KEY` | Optional | *(unset)* | Server-side OpenRouter key (used only when `ENABLE_AI_ASSISTANT=true`). |
| `OPENROUTER_MODEL` | Optional | `google/gemma-2-9b-it:free` | Model identifier when external AI mode is enabled. |
| `GITHUB_TOKEN` | Optional (Local/CI) | *(unset)* | Increases GitHub API rate limit when running `npm run sync:github`. |
