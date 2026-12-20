from enum import StrEnum
from uuid import UUID

from app.models.content_block import ContentBlock
from app.models.core import Base
from sqlalchemy import (
    CheckConstraint,
    ForeignKey,
)
from sqlalchemy.orm import Mapped, mapped_column


class FileBlockType(StrEnum):
    IMAGE = "image"
    AUDIO = "audio"
    DOCUMENT = "document"
    VIDEO = "video"

class BlockImage(Base):
    __tablename__ = "block_file"

    # ===============================
    # === COLUMNS ===
    # ===============================
    block_id: Mapped[UUID] = mapped_column(primary_key=True)
    content_block_id: Mapped[UUID] = mapped_column(
        ForeignKey(
            ContentBlock.id,
            ondelete="CASCADE",
        ),
    )
    
    file_id: Mapped[UUID]
    type: Mapped[str]


    # ===============================
    # === CONSTRAINTS ===
    # ===============================

    __table_args__ = (
        CheckConstraint(
            type.in_([file_type.value for file_type in FileBlockType]),
            name="ck_files_type",
        ),
        {"schema": "oceanocron_core"},
    )