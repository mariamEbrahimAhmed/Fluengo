"""Turns every exception into an `ErrorResponse`. Registered once in `main.py`."""

import logging

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException as StarletteHTTPException

from app.core.errors.codes import ERRORS, ErrorCode
from app.core.errors.schemas import ErrorBody, ErrorResponse, FieldError

logger = logging.getLogger(__name__)


class AppError(Exception):
    """Raise to end a request with an error: `raise AppError(ErrorCode.USER_NOT_FOUND)`."""

    def __init__(self, code: ErrorCode, message: str | None = None) -> None:
        self.code = code
        self.message = message
        super().__init__(message or code)


def error_response(
    code: ErrorCode, message: str | None = None, fields: list[FieldError] | None = None
) -> JSONResponse:
    status, default_message = ERRORS[code]
    body = ErrorResponse(
        error=ErrorBody(code=code, message=message or default_message, fields=fields)
    )
    return JSONResponse(status_code=status, content=body.model_dump(mode="json"))


async def handle_app_error(request: Request, exc: AppError) -> JSONResponse:
    return error_response(exc.code, exc.message)


async def handle_validation_error(request: Request, exc: RequestValidationError) -> JSONResponse:
    fields = []
    for error in exc.errors():
        # error["loc"] is e.g. ("body", "timezone"): skip "body", keep the field name.
        path = [str(part) for part in error["loc"][1:]]
        # A missing body has no field name: report it as "body".
        fields.append(FieldError(field=".".join(path) or "body", message=error["msg"]))
    return error_response(ErrorCode.VALIDATION_ERROR, fields=fields)


async def handle_http_error(request: Request, exc: StarletteHTTPException) -> JSONResponse:
    # Raised by FastAPI itself: an unknown URL or a wrong method.
    if exc.status_code == 404:
        return error_response(ErrorCode.NOT_FOUND)
    if exc.status_code == 405:
        return error_response(ErrorCode.METHOD_NOT_ALLOWED)
    logger.error("Unexpected HTTP error %s: %s", exc.status_code, exc.detail)
    return error_response(ErrorCode.INTERNAL_ERROR)


async def handle_unexpected_error(request: Request, exc: Exception) -> JSONResponse:
    # A bug on our side: log the full traceback, but never send it to the client.
    logger.exception("Unhandled error on %s %s", request.method, request.url.path, exc_info=exc)
    return error_response(ErrorCode.INTERNAL_ERROR)


def register_error_handlers(app: FastAPI) -> None:
    app.add_exception_handler(AppError, handle_app_error)
    app.add_exception_handler(RequestValidationError, handle_validation_error)
    app.add_exception_handler(StarletteHTTPException, handle_http_error)
    app.add_exception_handler(Exception, handle_unexpected_error)
