from typing import ClassVar
from uuid import UUID, uuid4

from sqlalchemy import JSON, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column

from app.models.core import Base
from app.models.entry import Entry


class Character(Base):
    __tablename__ = "characters"
    __table_args__: ClassVar = {"schema": "oceanocron_core"}

    id: Mapped[UUID] = mapped_column(primary_key=True, default=uuid4)
    entry_id: Mapped[UUID | None] = mapped_column(
        ForeignKey(Entry.id, name="fk_characters_entry_id", ondelete="SET NULL"),
        unique=True,
    )
    full_name: Mapped[str | None]
    race: Mapped[str | None]
    date_of_birth: Mapped[str | None]
    height: Mapped[str | None]
    eye_colour: Mapped[str | None]
    hair_colour: Mapped[str | None]
    languages: Mapped[list[str]] = mapped_column(JSON, default=list)
    occupation: Mapped[str | None]
    first_appearance: Mapped[str | None]
    status: Mapped[str | None]
    affiliation: Mapped[str | None]
