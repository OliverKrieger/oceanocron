from enum import StrEnum
from typing import Any
from uuid import UUID, uuid4

from sqlalchemy import JSON, CheckConstraint, ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.types import RecordStatus
from app.models.core import Base
from app.models.project import Project


class EntryType(StrEnum):
    NOTE = "note"
    CHARACTER = "character"
    LORE = "lore"
    EVENT = "event"
    GROUP = "group"
    LOCATION = "location"
    BELIEF = "belief"


class EntryVisibility(StrEnum):
    ALL = "all"
    OWNER_ONLY = "ownerOnly"


class Entry(Base):
    __tablename__ = "entries"

    id: Mapped[UUID] = mapped_column(primary_key=True, default=uuid4)
    project_id: Mapped[UUID | None] = mapped_column(
        ForeignKey(Project.id, name="fk_entries_project_id")
    )
    project: Mapped[Project | None] = relationship()
    type: Mapped[str] = mapped_column(
        String, default=EntryType.NOTE.value, server_default=EntryType.NOTE.value
    )
    title: Mapped[str]
    content: Mapped[str | None]
    entry_metadata: Mapped[dict[str, Any]] = mapped_column("metadata", JSON)
    visibility: Mapped[str] = mapped_column(String)
    status: Mapped[str] = mapped_column(
        String,
        default=RecordStatus.ACTIVE.value,
        server_default=RecordStatus.ACTIVE.value,
    )

    __table_args__ = (
        CheckConstraint(
            type.in_([entry_type.value for entry_type in EntryType]),
            name="ck_entries_type",
        ),
        CheckConstraint(
            visibility.in_([value.value for value in EntryVisibility]),
            name="ck_entries_visibility",
        ),
        CheckConstraint(
            status.in_([value.value for value in RecordStatus]),
            name="ck_entries_status",
        ),
        {"schema": "oceanocron_core"},
    )
