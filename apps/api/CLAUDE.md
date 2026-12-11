# Fluengo API (FastAPI)

## Structure

- `app/main.py`: app instance, CORS, router registration
- `app/config.py`: settings via `pydantic-settings`, read from `.env`
- `app/api/routes/`: one module per resource, each exposes `router`; register it in `main.py` under the `/api` prefix
- `tests/`: pytest, using `fastapi.testclient.TestClient`

## Commands (run in `apps/api`)

```bash
.venv/bin/pip install -e ".[dev]"   # install / after editing pyproject.toml
.venv/bin/fastapi dev app/main.py    # run with reload
.venv/bin/pytest -q                  # tests
.venv/bin/ruff check . && .venv/bin/ruff format .
```

## Rules

- Add dependencies to `pyproject.toml`, never `pip install` ad hoc.
- New config goes in `Settings` in `app/config.py` and in `.env`, never hardcoded.
- Type-annotate route handlers and use Pydantic models for request and response bodies.
- Every new route gets a test.
- Done means: `pytest` and `ruff check` pass.
