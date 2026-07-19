from datetime import datetime
from enum import Enum
from typing import TYPE_CHECKING
from uuid import UUID, uuid4

from sqlalchemy import Column, String
from sqlalchemy.dialects.postgresql import ARRAY
from sqlmodel import Field, Relationship, SQLModel

if TYPE_CHECKING:
    from app.models.application import Application
    from app.models.company import Company
    from app.models.contact import Contact


class JobStatus(str, Enum):
    open = "open"
    closed = "closed"
    stale = "stale"


class Seniority(str, Enum):
    intern = "intern"
    junior = "junior"
    mid = "mid"
    senior = "senior"
    lead = "lead"
    staff = "staff"
    principal = "principal"
    unspecified = "unspecified"


class Job(SQLModel, table=True):
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    company_id: UUID = Field(foreign_key="company.id", index=True)

    title: str = Field(index=True)
    location: str | None = None
    seniority: Seniority = Field(default=Seniority.unspecified, index=True)
    tech_stack: list[str] = Field(default_factory=list, sa_column=Column(ARRAY(String)))

    source_site: str = Field(index=True)
    source_url: str = Field(unique=True, index=True)
    description: str | None = None

    status: JobStatus = Field(default=JobStatus.open, index=True)
    scraped_at: datetime = Field(default_factory=datetime.utcnow)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    company: "Company" = Relationship(back_populates="jobs")
    contacts: list["Contact"] = Relationship(back_populates="job")
    application: "Application | None" = Relationship(
        back_populates="job", sa_relationship_kwargs={"uselist": False}
    )
