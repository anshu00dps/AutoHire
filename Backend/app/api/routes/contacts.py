from uuid import UUID

from fastapi import APIRouter
from sqlmodel import select

from app.api.deps import SessionDep
from app.models.contact import Contact
from app.schemas.contact import ContactCreate, ContactRead

router = APIRouter(prefix="/contacts", tags=["contacts"])


@router.post("", response_model=ContactRead, status_code=201)
async def create_contact(payload: ContactCreate, session: SessionDep) -> Contact:
    contact = Contact(**payload.model_dump())
    session.add(contact)
    await session.commit()
    await session.refresh(contact)
    return contact


@router.get("", response_model=list[ContactRead])
async def list_contacts(session: SessionDep, job_id: UUID | None = None) -> list[Contact]:
    query = select(Contact)
    if job_id is not None:
        query = query.where(Contact.job_id == job_id)
    query = query.order_by(Contact.confidence_score.desc())

    result = await session.exec(query)
    return list(result.all())
