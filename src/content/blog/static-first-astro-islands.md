---
title: 'Why Static-First Astro + Selective React Islands Beats Heavy SPAs for Engineering Portfolios'
description: 'Architectural lessons from migrating a React/Vite single-page portfolio to Astro 5 with self-hosted fonts, zero-JS static routes, and lazy-hydrated interactive islands.'
pubDate: 2026-12-10
category: 'Frontend Architecture'
tags: ['Astro', 'React', 'Performance', 'SEO', 'TypeScript']
draft: false
readingMinutes: 5
---

## The Problem with Default SPAs for Content-Heavy Sites

Single-page React applications are great for highly stateful internal workspaces, but for a personal engineering portfolio, recruiters and search engines mostly read static HTML: your bio, project case studies, résumé, and technical writing.

Shipping a full client-side router, animation runtime, and monolithic JavaScript bundle before the browser can even paint the hero headline hurts mobile Largest Contentful Paint (LCP) and adds unnecessary complexity for SEO metadata.

## Static HTML First, Islands Where Interactivity Earns Its Keep

With **Astro 5**, every route (`/`, `/projects/[slug]`, `/resume`, `/founder`, `/blog/[slug]`) compiles down to semantic, zero-JavaScript HTML and CSS at build time.

React is hydrated **only** on components that genuinely manage rich client state:

- **`client:idle`** for the `Ctrl+K` Command Palette and Portfolio Knowledge Assistant 2.0.
- **`client:load`** on `/projects` for instant multi-facet filtering and `/contact` for validated form submission.
- **`client:visible`** on `/lab` for the Sorting Algorithm Visualizer and Synthetic Linear Regression Explorer.

## Security & Cost Discipline

Keeping static assets on a CDN and isolating dynamic logic inside small, rate-limited serverless endpoints (`/api/contact`, `/api/assistant`) keeps operating costs at **$0/month** while minimizing the attack surface.
