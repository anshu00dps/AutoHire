from uuid import UUID

from fastapi import APIRouter, HTTPException
from sqlmodel import select

from app.api.deps import SessionDep
from app.models.company import Company
from app.schemas.company import CompanyCreate, CompanyRead

router = APIRouter(prefix="/companies", tags=["companies"])


@router.post("", response_model=CompanyRead, status_code=201)
async def create_company(payload: CompanyCreate, session: SessionDep) -> Company:
    company = Company(**payload.model_dump())
    session.add(company)
    await session.commit()
    await session.refresh(company)
    return company


@router.get("", response_model=list[CompanyRead])
async def list_companies(session: SessionDep) -> list[Company]:
    result = await session.exec(select(Company).order_by(Company.name))
    return list(result.all())


@router.get("/{company_id}", response_model=CompanyRead)
async def get_company(company_id: UUID, session: SessionDep) -> Company:
    company = await session.get(Company, company_id)
    if company is None:
        raise HTTPException(status_code=404, detail="Company not found")
    return company
