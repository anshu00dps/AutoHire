from datetime import datetime
from uuid import UUID

from fastapi import APIRouter, HTTPException
from sqlmodel import select

from app.api.deps import SessionDep
from app.models.application import Application, ApplicationStatus
from app.schemas.application import ApplicationCreate, ApplicationRead, ApplicationUpdate

router = APIRouter(prefix="/applications", tags=["applications"])


@router.post("", response_model=ApplicationRead, status_code=201)
async def create_application(payload: ApplicationCreate, session: SessionDep) -> Application:
    existing = await session.exec(select(Application).where(Application.job_id == payload.job_id))
    if existing.first() is not None:
        raise HTTPException(status_code=409, detail="Job is already being tracked")

    application = Application(**payload.model_dump())
    session.add(application)
    await session.commit()
    await session.refresh(application)
    return application


@router.get("", response_model=list[ApplicationRead])
async def list_applications(session: SessionDep, status: ApplicationStatus | None = None) -> list[Application]:
    query = select(Application)
    if status is not None:
        query = query.where(Application.status == status)
    query = query.order_by(Application.last_update.desc())

    result = await session.exec(query)
    return list(result.all())


@router.get("/{application_id}", response_model=ApplicationRead)
async def get_application(application_id: UUID, session: SessionDep) -> Application:
    application = await session.get(Application, application_id)
    if application is None:
        raise HTTPException(status_code=404, detail="Application not found")
    return application


@router.patch("/{application_id}", response_model=ApplicationRead)
async def update_application(
    application_id: UUID, payload: ApplicationUpdate, session: SessionDep
) -> Application:
    application = await session.get(Application, application_id)
    if application is None:
        raise HTTPException(status_code=404, detail="Application not found")

    updates = payload.model_dump(exclude_unset=True)
    for field, value in updates.items():
        setattr(application, field, value)
    application.last_update = datetime.utcnow()

    session.add(application)
    await session.commit()
    await session.refresh(application)
    return application
