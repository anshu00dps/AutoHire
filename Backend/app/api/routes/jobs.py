from uuid import UUID

from fastapi import APIRouter, HTTPException
from sqlalchemy.orm import selectinload
from sqlmodel import select

from app.api.deps import SessionDep
from app.models.job import Job, JobStatus, Seniority
from app.schemas.job import JobCreate, JobRead, JobReadWithContacts, JobUpdateStatus

router = APIRouter(prefix="/jobs", tags=["jobs"])


@router.post("", response_model=JobRead, status_code=201)
async def create_job(payload: JobCreate, session: SessionDep) -> Job:
    job = Job(**payload.model_dump())
    session.add(job)
    await session.commit()
    await session.refresh(job)
    return job


@router.get("", response_model=list[JobRead])
async def list_jobs(
    session: SessionDep,
    company_id: UUID | None = None,
    source_site: str | None = None,
    seniority: Seniority | None = None,
    status: JobStatus | None = None,
    search: str | None = None,
) -> list[Job]:
    query = select(Job)
    if company_id is not None:
        query = query.where(Job.company_id == company_id)
    if source_site is not None:
        query = query.where(Job.source_site == source_site)
    if seniority is not None:
        query = query.where(Job.seniority == seniority)
    if status is not None:
        query = query.where(Job.status == status)
    if search:
        query = query.where(Job.title.ilike(f"%{search}%"))
    query = query.order_by(Job.scraped_at.desc())

    result = await session.exec(query)
    return list(result.all())


@router.get("/{job_id}", response_model=JobReadWithContacts)
async def get_job(job_id: UUID, session: SessionDep) -> Job:
    query = select(Job).where(Job.id == job_id).options(selectinload(Job.contacts))
    result = await session.exec(query)
    job = result.first()
    if job is None:
        raise HTTPException(status_code=404, detail="Job not found")
    return job


@router.patch("/{job_id}/status", response_model=JobRead)
async def update_job_status(job_id: UUID, payload: JobUpdateStatus, session: SessionDep) -> Job:
    job = await session.get(Job, job_id)
    if job is None:
        raise HTTPException(status_code=404, detail="Job not found")
    job.status = payload.status
    session.add(job)
    await session.commit()
    await session.refresh(job)
    return job
