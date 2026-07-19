from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict

from app.models.contact import ContactRoleType


class ContactCreate(BaseModel):
    job_id: UUID
    name: str
    role_type: ContactRoleType = ContactRoleType.other
    email: str | None = None
    linkedin_url: str | None = None
    confidence_score: float = 0.0


class ContactRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    job_id: UUID
    name: str
    role_type: ContactRoleType
    email: str | None
    linkedin_url: str | None
    confidence_score: float
    created_at: datetime
