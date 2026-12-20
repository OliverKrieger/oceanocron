from uuid import UUID

from app.models.content_block import ContentBlock
from app.models.core import Base
from sqlalchemy import (
    ForeignKey,
)
from sqlalchemy.orm import Mapped, mapped_column


class BlockRichText(Base):
    __tablename__ = "block_rich_text"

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
    content: Mapped[str]

    # ===============================
    # === CONSTRAINTS ===
    # ===============================

    __table_args__ = (
        {"schema": "oceanocron_core"},
    )
