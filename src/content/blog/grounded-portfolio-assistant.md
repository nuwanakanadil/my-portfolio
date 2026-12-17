---
title: 'Designing Grounded, Zero-Cost Knowledge Assistants with Deterministic Fallbacks'
description: 'How to build a recruiter-oriented portfolio assistant that works reliably without mandatory LLM API keys, resists prompt injection, and cites verified pages.'
pubDate: 2026-12-14
category: 'AI Engineering'
tags: ['Information Retrieval', 'TypeScript', 'Security', 'Graceful Degradation']
draft: false
readingMinutes: 4
---

## Why API-Dependent Chatbots Fail Quietly in Production

When a portfolio chatbot directly wraps a third-party LLM endpoint without a fallback, any expired API key, rate limit, or daily quota reset turns the widget into an HTTP 500 error.

## Retrieval First, Optional LLM Second

A more resilient pattern separates **knowledge retrieval** from **optional generation**:

1. **Single Source of Truth:** Generate the assistant's knowledge chunks directly from the same typed TypeScript files (`src/data/profile.ts`, `src/data/projects.ts`) that render the website.
2. **Deterministic Local Retrieval:** Score keyword and content matches in pure TypeScript, returning concise factual excerpts alongside clickable internal source links (`/projects/mealmatrix`, `/resume`, `/contact`).
3. **Honest Boundaries:** When a visitor asks about unpublished information (or attempts prompt injection), explicitly state that the detail is not published rather than fabricating an answer.
4. **Optional Server-Side LLM Mode:** Only invoke an external provider when explicitly enabled via server-side environment variables, still grounded in retrieved context and protected by payload size limits and rate limits.
