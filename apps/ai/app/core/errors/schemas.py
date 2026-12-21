"""The one shape every error response has:

{ "error": { "code": "user_not_found", "message": "User not found", "fields": null } }
"""

from pydantic import BaseModel

from app.core.errors.codes import ErrorCode


class FieldError(BaseModel):
    field: str
    message: str


class ErrorBody(BaseModel):
    code: ErrorCode
    message: str
    # Only set for validation errors.
    fields: list[FieldError] | None = None


class ErrorResponse(BaseModel):
    error: ErrorBody
