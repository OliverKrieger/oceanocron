from sqlalchemy import Enum
from sqlalchemy.orm import DeclarativeBase

from app.core.types import RecordStatus


class Base(DeclarativeBase):
    """Shared base for ORM models."""

    type_annotation_map = {
        RecordStatus: Enum(
            RecordStatus,
            values_callable=lambda members: [member.value for member in members],
        ),
    }
