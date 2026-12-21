"""Every error code the API returns, with its HTTP status and default English message.

To add an error: add it to `ErrorCode` and to `ERRORS`, then add `errors.<code>` to the
en/de/ar locale files of the web and mobile apps (they translate the code, not the message).
"""

from enum import StrEnum
from http import HTTPStatus


class ErrorCode(StrEnum):
    # General
    BAD_REQUEST = "bad_request"
    UNAUTHORIZED = "unauthorized"
    FORBIDDEN = "forbidden"
    NOT_FOUND = "not_found"
    METHOD_NOT_ALLOWED = "method_not_allowed"
    CONFLICT = "conflict"
    VALIDATION_ERROR = "validation_error"
    TOO_MANY_REQUESTS = "too_many_requests"
    INTERNAL_ERROR = "internal_error"
    # Users
    USER_NOT_FOUND = "user_not_found"
    USER_ALREADY_EXISTS = "user_already_exists"
    SAME_LANGUAGE = "same_language"


ERRORS: dict[ErrorCode, tuple[HTTPStatus, str]] = {
    # General
    ErrorCode.BAD_REQUEST: (HTTPStatus.BAD_REQUEST, "Bad request"),
    ErrorCode.UNAUTHORIZED: (HTTPStatus.UNAUTHORIZED, "Not signed in or the token is invalid"),
    ErrorCode.FORBIDDEN: (HTTPStatus.FORBIDDEN, "Not allowed"),
    ErrorCode.NOT_FOUND: (HTTPStatus.NOT_FOUND, "Not found"),
    ErrorCode.METHOD_NOT_ALLOWED: (HTTPStatus.METHOD_NOT_ALLOWED, "Method not allowed"),
    ErrorCode.CONFLICT: (HTTPStatus.CONFLICT, "Conflict"),
    ErrorCode.VALIDATION_ERROR: (HTTPStatus.UNPROCESSABLE_ENTITY, "Some fields are invalid"),
    ErrorCode.TOO_MANY_REQUESTS: (HTTPStatus.TOO_MANY_REQUESTS, "Too many requests"),
    ErrorCode.INTERNAL_ERROR: (HTTPStatus.INTERNAL_SERVER_ERROR, "Something went wrong"),
    # Users
    ErrorCode.USER_NOT_FOUND: (HTTPStatus.NOT_FOUND, "User not found"),
    ErrorCode.USER_ALREADY_EXISTS: (HTTPStatus.CONFLICT, "User already exists"),
    ErrorCode.SAME_LANGUAGE: (HTTPStatus.BAD_REQUEST, "Target and native language must differ"),
}
