from datetime import UTC, datetime

from sqlmodel import Session, select

from app.models.refresh_token import RefreshToken
from app.repositories.base import Repository


class RefreshTokenRepository(Repository[RefreshToken]):
    def __init__(self, session: Session) -> None:
        super().__init__(session, RefreshToken)

    def get_by_token_hash(self, token_hash: str) -> RefreshToken | None:
        return self.session.exec(
            select(RefreshToken).where(RefreshToken.token_hash == token_hash)
        ).first()

    def revoke(self, refresh_token: RefreshToken) -> RefreshToken:
        now = datetime.now(UTC)
        refresh_token.revoked_at = now
        refresh_token.updated_at = now
        return self.add(refresh_token)
