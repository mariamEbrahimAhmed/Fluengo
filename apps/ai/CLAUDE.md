# Fluengo AI (FastAPI)

The AI and language-processing service (later: spaCy, LLM calls). **Private:** only the NestJS API (`apps/api`) calls it. Mobile and web never do. It has no users, no database and no Clerk: the API checks who the user is and sends only what the AI work needs.

## Structure (by feature)

- `app/main.py`: app instance, logging, error handlers, router registration
- `app/core/`: code every feature shares
  - `config.py`: settings via `pydantic-settings`, read from `.env`
  - `errors/`: `codes.py` (every `ErrorCode` with its HTTP status and message), `schemas.py` (the one error response shape), `handlers.py` (`AppError` and the exception handlers)
- `app/<feature>/` (`health`, later e.g. `words`, `stories`): everything about one feature
  - `router.py`: endpoints, exposes `router`; register it in `main.py` under the `/api` prefix
  - `schemas.py`: Pydantic request/response models and enums
  - `service.py` (logic): only once there is something to put in it
- `tests/`: mirrors `app/` (`tests/core/`, `tests/health/`…), pytest with `fastapi.testclient.TestClient`

## Commands (run in `apps/ai`)

```bash
.venv/bin/pip install -e ".[dev]"            # install / after editing pyproject.toml
.venv/bin/fastapi dev app/main.py --port 8001  # run with reload (or `pnpm dev:ai` from the root)
.venv/bin/pytest -q                          # tests
.venv/bin/ruff check . && .venv/bin/ruff format .
```

## Rules

- Add dependencies to `pyproject.toml`, never `pip install` ad hoc.
- New config goes in `Settings` in `app/core/config.py` and in `.env`, never hardcoded.
- Type-annotate route handlers and use Pydantic models for request and response bodies.
- Every new route gets a test.
- Fail a request with `raise AppError(ErrorCode.X)`, never `HTTPException`: every error must have the shared shape. New codes go in `app/core/errors/codes.py`.
- Before the first real AI endpoint, add a shared secret that only the API knows: every route except `/health` rejects requests without it.
- Create a feature's files only when they have content: no empty placeholder modules.
- Done means: `pytest` and `ruff check` pass.
