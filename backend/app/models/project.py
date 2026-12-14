from typing import ClassVar
from uuid import UUID, uuid4

from sqlalchemy import CheckConstraint
from sqlalchemy.orm import Mapped, mapped_column

from app.core.types import RecordStatus
from app.models.core import Base


class Project(Base):
    __tablename__ = "projects"
    
    id: Mapped[UUID] = mapped_column(primary_key=True, default=uuid4)
    name: Mapped[str]
    status: Mapped[RecordStatus] = mapped_column(default=RecordStatus.ACTIVE, server_default=RecordStatus.ACTIVE)

    __table_args__: ClassVar[dict[str, str]] = (
        CheckConstraint(
            status.in_([value.value for value in RecordStatus]),
            name="ck_entries_status",
        ),
        {"schema": "oceanocron_core"},
    )
