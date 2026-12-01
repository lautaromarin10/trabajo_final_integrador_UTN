from sqlmodel import Session, select

from app.core.roles import PortalRole
from app.core.security import hash_password
from app.models.portal_user import PortalUser

ADMIN_EMAIL = "admin@admin.com"
ADMIN_PASSWORD = "Admin$1234"


def seed_admin_user(session: Session) -> None:
    existing = session.exec(
        select(PortalUser).where(PortalUser.email == ADMIN_EMAIL)
    ).first()
    if existing:
        return

    session.add(
        PortalUser(
            email=ADMIN_EMAIL,
            password_hash=hash_password(ADMIN_PASSWORD),
            role=PortalRole.ADMIN,
        )
    )
    session.commit()