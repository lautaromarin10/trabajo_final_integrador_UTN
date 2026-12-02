from datetime import date

from sqlmodel import Session, select

from app.core.roles import PortalRole
from app.core.security import hash_password
from app.models.person import Person
from app.models.portal_user import PortalUser

#SEED DE DATOS DE ADMINISTRADOR
ADMIN_EMAIL = "admin@admin.com"
ADMIN_PASSWORD = "Admin$1234"
ADMIN_DOCUMENT_TYPE = "DNI"
ADMIN_DOCUMENT_NUMBER = "ADMIN"
ADMIN_NAME = "Administrador"
ADMIN_LAST_NAME = "Anónimo"
ADMIN_NATIONALITY = "Argentina"
ADMIN_BIRTH_DATE = date(1990, 1, 1)


def _admin_person(session: Session) -> Person:
    existing = session.exec(
        select(Person).where(
            Person.tipo_documento == ADMIN_DOCUMENT_TYPE,
            Person.numero_documento == ADMIN_DOCUMENT_NUMBER,
        )
    ).first()
    if existing:
        return existing

    person = Person(
        nombre=ADMIN_NAME,
        apellido=ADMIN_LAST_NAME,
        tipo_documento=ADMIN_DOCUMENT_TYPE,
        numero_documento=ADMIN_DOCUMENT_NUMBER,
        fecha_nacimiento=ADMIN_BIRTH_DATE,
        nacionalidad=ADMIN_NATIONALITY,
    )
    session.add(person)
    session.flush()
    return person


def seed_admin_user(session: Session) -> None:
    existing = session.exec(
        select(PortalUser).where(PortalUser.email == ADMIN_EMAIL)
    ).first()
    if existing:
        if existing.persona_id is None:
            existing.persona_id = _admin_person(session).id
            session.add(existing)
            session.commit()
        return

    session.add(
        PortalUser(
            persona_id=_admin_person(session).id,
            email=ADMIN_EMAIL,
            password_hash=hash_password(ADMIN_PASSWORD),
            role=PortalRole.ADMIN,
        )
    )
    session.commit()
