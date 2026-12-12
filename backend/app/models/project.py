from typing import ClassVar
from uuid import UUID

from sqlalchemy.orm import Mapped, mapped_column

from app.models.core import Base


class Project(Base):
    __tablename__ = "projects"
    __table_args__: ClassVar[dict[str, str]] = {"schema": "oceanocron_core"}

    id: Mapped[UUID] = mapped_column(primary_key=True)
    name: Mapped[str]
