from datetime import UTC, datetime, timedelta

from fastapi import HTTPException, status

from app.core.security import (
    REFRESH_TOKEN_EXPIRE_DAYS,
    create_refresh_token,
    hash_refresh_token,
)
from app.core.unit_of_work import UnitOfWork
from app.models.portal_user import PortalUser
from app.models.refresh_token import RefreshToken


def _unauthorized() -> HTTPException:
    return HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Sesión expirada",
        headers={"WWW-Authenticate": "Bearer"},
    )


def issue_refresh_token(portal_user_id: int, unit_of_work: UnitOfWork) -> str:
    raw_token = create_refresh_token()
    unit_of_work.refresh_tokens.add(
        RefreshToken(
            usuario_portal_id=portal_user_id,
            token_hash=hash_refresh_token(raw_token),
            expires_at=datetime.now(UTC) + timedelta(days=REFRESH_TOKEN_EXPIRE_DAYS),
        )
    )
    return raw_token


def revoke_refresh_token(raw_token: str | None, unit_of_work: UnitOfWork) -> None:
    if not raw_token:
        return

    stored_token = unit_of_work.refresh_tokens.get_by_token_hash(
        hash_refresh_token(raw_token)
    )
    if stored_token is None or stored_token.revoked_at is not None:
        return

    unit_of_work.refresh_tokens.revoke(stored_token)


def rotate_refresh_token(
    raw_token: str | None, unit_of_work: UnitOfWork
) -> tuple[PortalUser, str]:
    if not raw_token:
        raise _unauthorized()

    stored_token = unit_of_work.refresh_tokens.get_by_token_hash(
        hash_refresh_token(raw_token)
    )
    if stored_token is None or stored_token.revoked_at is not None:
        raise _unauthorized()

    expires_at = stored_token.expires_at
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=UTC)
    if expires_at <= datetime.now(UTC):
        unit_of_work.refresh_tokens.revoke(stored_token)
        raise _unauthorized()

    portal_user = unit_of_work.portal_users.get_active(stored_token.usuario_portal_id)
    if portal_user is None:
        unit_of_work.refresh_tokens.revoke(stored_token)
        raise _unauthorized()

    unit_of_work.refresh_tokens.revoke(stored_token)
    return portal_user, issue_refresh_token(
        stored_token.usuario_portal_id, unit_of_work
    )
