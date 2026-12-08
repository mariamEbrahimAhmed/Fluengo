# Fluengo

Monorepo for the Fluengo backend, web app and mobile app.

| Path          | Stack                         | Dev URL                   |
| ------------- | ----------------------------- | ------------------------- |
| `apps/api`    | FastAPI (Python 3.12+)        | http://localhost:8000     |
| `apps/web`    | Next.js (App Router, Tailwind)| http://localhost:3000     |
| `apps/mobile` | React Native (Expo)           | Expo Go / simulator       |

## Setup

```bash
# JS apps (web + mobile)
pnpm install

# Backend
cd apps/api
python3 -m venv .venv
.venv/bin/pip install -e ".[dev]"
# then fill in apps/api/.env (not committed)
```

## Run

```bash
pnpm dev:api      # FastAPI with reload, docs at /docs
pnpm dev:web      # Next.js
pnpm dev:mobile   # Expo dev server
```

## Branches

- `master`: production
- `test`: staging / QA
- `develop`: integration
- `feature/*`, `bugfix/*`, `chore/*`: branched from `develop`
