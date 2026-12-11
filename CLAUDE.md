# Fluengo

Monorepo: FastAPI backend, Next.js web app, Expo React Native mobile app.

## Shared rules (apply to every app)

1. **Never commit unless explicitly asked.** Make changes, show them, and wait. Never push without being asked either.
2. When asked to commit, make one commit per app (`api`, `web`, `mobile`) plus one for root changes. Never mix apps in a commit.
3. Commit messages: `type(scope): summary`, e.g. `feat(api): add lesson endpoint`, `chore(web): ...`. Types: `feat`, `fix`, `chore`, `refactor`, `docs`, `test`. Root-only changes have no scope.
4. Never commit `.env` files or secrets. Every app ignores `.env*`.
5. Branches: work on `feature/*`, `bugfix/*` or `chore/*` branched from `develop`. Flow: `develop` → `test` → `master` (production).
6. Remove framework starter/demo content (logos, welcome text, sample screens) rather than building on it.
7. Before calling a task done, run the checks for every app you touched (see each app's CLAUDE.md).

## Layout

| Path          | Stack                          | Instructions             |
| ------------- | ------------------------------ | ------------------------ |
| `apps/api`    | FastAPI, Python 3.12+, venv    | `apps/api/CLAUDE.md`     |
| `apps/web`    | Next.js App Router, Tailwind   | `apps/web/CLAUDE.md`     |
| `apps/mobile` | Expo, Expo Router              | `apps/mobile/CLAUDE.md`  |

## Commands (from repo root)

```bash
pnpm install      # web + mobile (pnpm workspace, hoisted node_modules for React Native)
pnpm dev:api      # http://localhost:8000, docs at /docs
pnpm dev:web      # http://localhost:3000
pnpm dev:mobile   # Expo dev server
```

Use pnpm for JS packages, never npm or yarn. The backend uses its own venv at `apps/api/.venv`.
