from uuid import UUID, uuid4

from sqlalchemy import (
    CheckConstraint,
    ForeignKey,
    ForeignKeyConstraint,
    UniqueConstraint,
)
from sqlalchemy.orm import Mapped, mapped_column

from app.models.core import Base
from app.models.entry import Entry


class ContentBlock(Base):
    __tablename__ = "content_blocks"

    # ===============================
    # === COLUMNS ===
    # ===============================

    id: Mapped[UUID] = mapped_column(
        primary_key=True,
        default=uuid4,
    )

    entry_id: Mapped[UUID] = mapped_column(
        ForeignKey(
            Entry.id,
            ondelete="CASCADE",
            name="fk_content_blocks_entry_id",
        )
    )

    parent_id: Mapped[UUID | None]
    priority: Mapped[int]
    type: Mapped[str]

    # ===============================
    # === CONSTRAINTS ===
    # ===============================

    __table_args__ = (
        CheckConstraint(
            "parent_id <> id",
            name="ck_content_blocks_not_own_parent",
        ),
        UniqueConstraint(
            "entry_id",
            "id",
            name="uq_content_blocks_entry_id_id",
        ),
        UniqueConstraint(
            "id",
            "type",
            name="uq_content_blocks_id_type",
        ),
        UniqueConstraint(
            "entry_id",
            "parent_id",
            "priority",
            name="uq_content_blocks_sibling_priority",
            postgresql_nulls_not_distinct=True,
            deferrable=True,
            initially="DEFERRED",
        ),
        ForeignKeyConstraint(
            ["entry_id", "parent_id"],
            [
                "oceanocron_core.content_blocks.entry_id",
                "oceanocron_core.content_blocks.id",
            ],
            name="fk_content_blocks_parent",
            ondelete="CASCADE",
        ),
        {"schema": "oceanocron_core"},
    )