"""Who is calling: checks the Clerk session token the apps send as `Authorization: Bearer <token>`."""

from typing import Annotated

from clerk_backend_api import Clerk
from clerk_backend_api.security.types import AuthenticateRequestOptions
from fastapi import Depends, Request

from app.core.config import settings
from app.core.errors import AppError, ErrorCode

clerk = Clerk(bearer_auth=settings.clerk_secret_key.get_secret_value())


def get_auth_id(request: Request) -> str:
    """The signed-in user's Clerk id. Fails with 401 when the token is missing or invalid."""
    state = clerk.authenticate_request(
        request, AuthenticateRequestOptions(authorized_parties=settings.cors_origins)
    )
    if not state.is_signed_in or not state.payload:
        raise AppError(ErrorCode.UNAUTHORIZED)
    return state.payload["sub"]


AuthId = Annotated[str, Depends(get_auth_id)]


def get_email(auth_id: AuthId) -> str:
    """The user's primary email, asked from Clerk: the session token has none. Only used at sign-up."""
    user = clerk.users.get(user_id=auth_id)
    for address in user.email_addresses:
        if address.id == user.primary_email_address_id:
            return address.email_address
    raise AppError(ErrorCode.UNAUTHORIZED, "This account has no email address")


Email = Annotated[str, Depends(get_email)]
