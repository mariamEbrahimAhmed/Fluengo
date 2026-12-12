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
8. **Similar components are one component with variants.** If two pieces of UI look alike and differ only in size, colour, an icon or what sits at the end (e.g. settings row, notebook row, review option), build one component with a `variant`/`size` prop or an optional slot, not two components. Components exist to remove duplication. Before creating a component, check whether an existing one can take a variant instead.
9. **Keep it simple.** Prefer the plainest code that works over clever abstractions: few props, no layers "for later", no generic helpers until something is used twice. Only add complexity when leaving it out would cause a real bug (accessibility, crashes, wrong data).

## Design tokens (strict)

Colours, type, radius, spacing and shadows from the Figma "Foundations" page are defined in **three files**:

| File | Used by |
| --- | --- |
| `apps/mobile/src/constants/theme.ts` | Mobile JS values: text styles, icons, navigation theme |
| `apps/mobile/src/global.css` | Mobile NativeWind classes (`bg-surface`, `rounded-md`…) |
| `apps/web/src/app/globals.css` | Web Tailwind classes |

**Every token change goes into all three files in the same change.** This includes adding, renaming, removing or changing a colour or shade, a dark-mode value, a radius, a font size or a shadow. No exceptions, even for "just one colour":

- Use the same token name everywhere (`--bg-surface` in CSS, `bgSurface` in `theme.ts`).
- Give every colour both a light and a dark value, in all three files.
- Never hard-code a hex value, font size or radius in a component. If a value from Figma has no token, add the token to all three files first.
- Before calling the task done, search all three files for the token name and confirm each has it, with the same values.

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
