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
- **Always localize.** No hardcoded user-facing text: every route lives under `src/app/[lang]/`, and Server Components read strings with `const dict = await getDictionary()` from `@/i18n/dictionaries`. Keys live in `src/i18n/locales/<lang>.json` (`en`, `de`, `ar`; English is the source of truth and is type-checked); add every new key to every language file. Arabic is right-to-left: use logical classes (`ps-4`, `me-2`, `text-start`), not `pl-4`/`mr-2`/`text-left`.
- Done means: `lint` and `build` pass.
