from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict

from app.models.job import JobStatus, Seniority
from app.schemas.contact import ContactRead


class JobCreate(BaseModel):
    company_id: UUID
    title: str
    location: str | None = None
    seniority: Seniority = Seniority.unspecified
    tech_stack: list[str] = []
    source_site: str
    source_url: str
    description: str | None = None
    status: JobStatus = JobStatus.open


class JobUpdateStatus(BaseModel):
    status: JobStatus


class JobRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    company_id: UUID
    title: str
    location: str | None
    seniority: Seniority
    tech_stack: list[str]
    source_site: str
    source_url: str
    description: str | None
    status: JobStatus
    scraped_at: datetime
    created_at: datetime
    updated_at: datetime


class JobReadWithContacts(JobRead):
    contacts: list[ContactRead] = []
