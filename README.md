# AI Portfolio Assistant

Personal portfolio site with a Vite frontend and a small local assistant backend under `/api/assistant`.

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

This starts the frontend and the local assistant backend together. Vite handles frontend hot reload, and the backend restarts automatically when files under `server/` or imported `api/` modules change.

## Environment Variables

Create a `.env.local` file in the project root if you want to enable the real AI response mode:

```bash
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-4o-mini
```

If `OPENAI_API_KEY` is not set, the assistant falls back to the built-in local response engine.

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## Notes

- The frontend runs on Vite and will pick a different port if `5173` is already in use.
- The backend listens on a local API port chosen by the dev script.
