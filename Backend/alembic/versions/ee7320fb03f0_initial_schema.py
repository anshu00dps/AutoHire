"""initial schema

Revision ID: ee7320fb03f0
Revises:
Create Date: 2026-07-19 18:04:08.383978

"""
from typing import Sequence, Union

import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

from alembic import op

# revision identifiers, used by Alembic.
revision: str = 'ee7320fb03f0'
down_revision: Union[str, Sequence[str], None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    op.create_table(
        "company",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("name", sa.String(), nullable=False),
        sa.Column("domain", sa.String(), nullable=True),
        sa.Column("industry", sa.String(), nullable=True),
        sa.Column("created_at", sa.DateTime(), nullable=False),
    )
    op.create_index("ix_company_name", "company", ["name"])
    op.create_index("ix_company_domain", "company", ["domain"])

    op.create_table(
        "job",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("company_id", postgresql.UUID(as_uuid=True), sa.ForeignKey("company.id"), nullable=False),
        sa.Column("title", sa.String(), nullable=False),
        sa.Column("location", sa.String(), nullable=True),
        sa.Column(
            "seniority",
            sa.Enum(
                "intern", "junior", "mid", "senior", "lead", "staff", "principal", "unspecified",
                name="seniority",
            ),
            nullable=False,
            server_default="unspecified",
        ),
        sa.Column("tech_stack", postgresql.ARRAY(sa.String()), nullable=False, server_default="{}"),
        sa.Column("source_site", sa.String(), nullable=False),
        sa.Column("source_url", sa.String(), nullable=False, unique=True),
        sa.Column("description", sa.Text(), nullable=True),
        sa.Column(
            "status",
            sa.Enum("open", "closed", "stale", name="jobstatus"),
            nullable=False,
            server_default="open",
        ),
        sa.Column("scraped_at", sa.DateTime(), nullable=False),
        sa.Column("created_at", sa.DateTime(), nullable=False),
        sa.Column("updated_at", sa.DateTime(), nullable=False),
    )
    op.create_index("ix_job_company_id", "job", ["company_id"])
    op.create_index("ix_job_title", "job", ["title"])
    op.create_index("ix_job_seniority", "job", ["seniority"])
    op.create_index("ix_job_source_site", "job", ["source_site"])
    op.create_index("ix_job_source_url", "job", ["source_url"], unique=True)
    op.create_index("ix_job_status", "job", ["status"])

    op.create_table(
        "contact",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("job_id", postgresql.UUID(as_uuid=True), sa.ForeignKey("job.id"), nullable=False),
        sa.Column("name", sa.String(), nullable=False),
        sa.Column(
            "role_type",
            sa.Enum(
                "hr", "talent_acquisition", "hiring_manager", "technical_lead", "other",
                name="contactroletype",
            ),
            nullable=False,
            server_default="other",
        ),
        sa.Column("email", sa.String(), nullable=True),
        sa.Column("linkedin_url", sa.String(), nullable=True),
        sa.Column("confidence_score", sa.Float(), nullable=False, server_default="0.0"),
        sa.Column("created_at", sa.DateTime(), nullable=False),
    )
    op.create_index("ix_contact_job_id", "contact", ["job_id"])
    op.create_index("ix_contact_role_type", "contact", ["role_type"])

    op.create_table(
        "application",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("job_id", postgresql.UUID(as_uuid=True), sa.ForeignKey("job.id"), nullable=False, unique=True),
        sa.Column(
            "status",
            sa.Enum("applied", "interview", "offer", "rejected", "withdrawn", name="applicationstatus"),
            nullable=False,
            server_default="applied",
        ),
        sa.Column("applied_on", sa.Date(), nullable=False),
        sa.Column("last_update", sa.DateTime(), nullable=False),
        sa.Column("notes", sa.Text(), nullable=True),
    )
    op.create_index("ix_application_job_id", "application", ["job_id"], unique=True)
    op.create_index("ix_application_status", "application", ["status"])


def downgrade() -> None:
    """Downgrade schema."""
    op.drop_table("application")
    op.drop_table("contact")
    op.drop_table("job")
    op.drop_table("company")

    sa.Enum(name="applicationstatus").drop(op.get_bind(), checkfirst=True)
    sa.Enum(name="contactroletype").drop(op.get_bind(), checkfirst=True)
    sa.Enum(name="jobstatus").drop(op.get_bind(), checkfirst=True)
    sa.Enum(name="seniority").drop(op.get_bind(), checkfirst=True)
