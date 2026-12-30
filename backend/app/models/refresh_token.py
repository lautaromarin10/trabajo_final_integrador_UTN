from datetime import datetime

from sqlmodel import Field

from app.models.generic_model import GenericModel


class RefreshToken(GenericModel, table=True):
    __tablename__ = "refresh_token"

    usuario_portal_id: int = Field(foreign_key="usuario_portal.id", index=True)
    token_hash: str = Field(unique=True, index=True)
    expires_at: datetime
    revoked_at: datetime | None = None
