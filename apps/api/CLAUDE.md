# Fluengo API (FastAPI)

## Structure (by feature)

- `app/main.py`: app instance, logging, CORS, error handlers, router registration
- `app/core/`: code every feature shares
  - `config.py`: settings via `pydantic-settings`, read from `.env`
  - `db.py`: SQLAlchemy engine, `Base` for models, `DbSession` dependency (Postgres)
  - `auth.py`: Clerk sign-in. `AuthId` (the caller's Clerk user id, 401 without a valid token) and `Email` (asked from Clerk, only at sign-up)
  - `errors/`: `codes.py` (every `ErrorCode` with its HTTP status and message), `schemas.py` (the one error response shape), `handlers.py` (`AppError` and the exception handlers)
- `app/<feature>/` (`users`, `health`, later `words`, `stories`, `reviews`): everything about one feature
  - `router.py`: endpoints, exposes `router`; register it in `main.py` under the `/api` prefix
  - `schemas.py`: Pydantic request/response models and enums
  - `models.py` (database tables) and `service.py` (logic): only once there is something to put in them
- `migrations/`: Alembic migrations, one file per database change
- `tests/`: mirrors `app/` (`tests/core/`, `tests/health/`…), pytest with `fastapi.testclient.TestClient`

## Commands (run in `apps/api`)

```bash
.venv/bin/pip install -e ".[dev]"   # install / after editing pyproject.toml
docker compose up -d                 # start local Postgres
.venv/bin/alembic upgrade head       # apply migrations
.venv/bin/alembic revision --autogenerate -m "add words"   # after changing a model
.venv/bin/fastapi dev app/main.py    # run with reload
.venv/bin/pytest -q                  # tests
.venv/bin/ruff check . && .venv/bin/ruff format .
```

## Rules

- Add dependencies to `pyproject.toml`, never `pip install` ad hoc.
- New config goes in `Settings` in `app/core/config.py` and in `.env`, never hardcoded.
- Type-annotate route handlers and use Pydantic models for request and response bodies.
- Every new route gets a test.
- Fail a request with `raise AppError(ErrorCode.X)`, never `HTTPException`: every error must have the shared shape. New codes go in `app/core/errors/codes.py`.
- Endpoints for a signed-in user take `auth_id: AuthId`; only public ones (like `/health`) skip it.
- Every database change goes through a migration: change the model, autogenerate, read the generated file, commit both. A new `models.py` must be imported in `migrations/env.py`.
- Create a feature's files only when they have content: no empty placeholder modules.
- Done means: `pytest` and `ruff check` pass.
