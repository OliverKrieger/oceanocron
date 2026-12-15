from uuid import UUID, uuid4

from sqlalchemy import CheckConstraint, String, column
from sqlalchemy.orm import Mapped, mapped_column

from app.core.types import ProjectTheme, RecordStatus
from app.models.core import StatusModel


class Project(StatusModel):
    __tablename__ = "projects"

    id: Mapped[UUID] = mapped_column(primary_key=True, default=uuid4)
    name: Mapped[str]
    theme: Mapped[str | None] = mapped_column(String)

    __table_args__ = (
        CheckConstraint(
            theme.in_([value.value for value in ProjectTheme]),
            name="ck_projects_theme",
        ),
        CheckConstraint(
            column("status").in_([value.value for value in RecordStatus]),
            name="ck_projects_status",
        ),
        {"schema": "oceanocron_core"},
    )
