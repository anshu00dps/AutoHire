from datetime import date, datetime
from enum import Enum
from typing import TYPE_CHECKING
from uuid import UUID, uuid4

from sqlmodel import Field, Relationship, SQLModel

if TYPE_CHECKING:
    from app.models.job import Job


class ApplicationStatus(str, Enum):
    applied = "applied"
    interview = "interview"
    offer = "offer"
    rejected = "rejected"
    withdrawn = "withdrawn"


class Application(SQLModel, table=True):
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    job_id: UUID = Field(foreign_key="job.id", unique=True, index=True)

    status: ApplicationStatus = Field(default=ApplicationStatus.applied, index=True)
    applied_on: date = Field(default_factory=date.today)
    last_update: datetime = Field(default_factory=datetime.utcnow)
    notes: str | None = None

    job: "Job" = Relationship(back_populates="application")
