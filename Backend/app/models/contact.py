from datetime import datetime
from enum import Enum
from typing import TYPE_CHECKING
from uuid import UUID, uuid4

from sqlmodel import Field, Relationship, SQLModel

if TYPE_CHECKING:
    from app.models.job import Job


class ContactRoleType(str, Enum):
    hr = "hr"
    talent_acquisition = "talent_acquisition"
    hiring_manager = "hiring_manager"
    technical_lead = "technical_lead"
    other = "other"


class Contact(SQLModel, table=True):
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    job_id: UUID = Field(foreign_key="job.id", index=True)

    name: str
    role_type: ContactRoleType = Field(default=ContactRoleType.other, index=True)
    email: str | None = None
    linkedin_url: str | None = None
    confidence_score: float = Field(default=0.0)

    created_at: datetime = Field(default_factory=datetime.utcnow)

    job: "Job" = Relationship(back_populates="contacts")
