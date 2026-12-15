from sqlalchemy import String
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column

from app.core.types import RecordStatus


class Base(DeclarativeBase):
    """Shared base for ORM models."""


class StatusModel(Base):
    """Base for records that can be archived."""

    __abstract__ = True

    status: Mapped[str] = mapped_column(
        String,
        default=RecordStatus.ACTIVE.value,
        server_default=RecordStatus.ACTIVE.value,
    )
