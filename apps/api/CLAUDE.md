@AGENTS.md

# Fluengo API (NestJS)

The app's backend: users, auth (Clerk) and data (Postgres). Mobile and web talk only to this API. For AI and language work it calls the private FastAPI service in `apps/ai`.

## Structure (by feature)

- `src/main.ts`: starts the server on `PORT` (8000 by default)
- `src/setup-app.ts`: the `/api` prefix and CORS, shared by `main.ts` and the tests
- `src/app.module.ts`: root module, imports every feature module
- `src/<feature>/` (`health`, later `users`, `words`, `stories`, `reviews`): one module per feature
  - `<feature>.module.ts`, `<feature>.controller.ts` (endpoints), `<feature>.service.ts` (logic): a service only once there is logic
  - `dto/`: request and response classes
- `test/`: endpoint tests (`*.e2e-spec.ts`) against the real app with `supertest`. Unit tests sit beside the code as `*.spec.ts`

## Commands (run in `apps/api`)

```bash
pnpm start:dev     # run with reload (or `pnpm dev:api` from the root)
pnpm test          # all tests (Vitest)
pnpm lint          # oxlint
pnpm exec tsc --noEmit
pnpm build
```

## Rules

- Add packages with `pnpm add` in `apps/api` (pnpm workspace). Prefer Nest's first-party packages (see AGENTS.md).
- Config and secrets come from `.env` (`DATABASE_URL`, `CLERK_SECRET_KEY`), never hardcoded.
- Every new endpoint gets a test in `test/`.
- Create a feature's files only when they have content: no empty placeholder modules.
- Done means: `pnpm test`, `pnpm lint` and `tsc --noEmit` pass.
