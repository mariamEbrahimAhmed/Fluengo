import logging

from fastapi import FastAPI

from app.core.config import settings
from app.core.errors import ErrorResponse, register_error_handlers
from app.health.router import router as health_router

logging.basicConfig(
    level=settings.log_level.upper(),
    format="%(asctime)s %(levelname)s %(name)s: %(message)s",
)

# Every error response has the ErrorResponse shape: show it in the API docs too.
app = FastAPI(
    title=settings.app_name,
    responses={"default": {"model": ErrorResponse, "description": "Error"}},
)
register_error_handlers(app)

app.include_router(health_router, prefix="/api")
