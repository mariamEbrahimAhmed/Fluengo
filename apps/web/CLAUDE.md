@AGENTS.md

# Fluengo Web (Next.js)

## Structure

- `src/app/`: App Router routes, layouts and `globals.css` (Tailwind v4)
- Import alias `@/*` → `src/*`

## Commands (from repo root)

```bash
pnpm dev:web
pnpm --filter web lint
pnpm --filter web build
```

## Rules

- Only `NEXT_PUBLIC_*` env vars reach the browser. The API base URL is `NEXT_PUBLIC_API_URL`.
- Prefer Server Components; add `"use client"` only where interactivity needs it.
- Style with Tailwind utility classes.
- Done means: `lint` and `build` pass.
