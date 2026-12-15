from typing import Annotated, TypedDict
from uuid import UUID

from pydantic import BaseModel, ConfigDict, RootModel, StringConstraints, with_config

from app.core.types import ProjectTheme, RecordStatus
from app.schemas.pagination import PageQuery


class ProjectListQuery(PageQuery):
    name: str | None = None
    status: RecordStatus | None = None


class ProjectCreate(BaseModel):
    model_config = ConfigDict(extra="forbid")

    name: str
    theme: ProjectTheme | None = None


@with_config(ConfigDict(extra="forbid"))
class ProjectChanges(TypedDict, total=False):
    name: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1)]
    theme: ProjectTheme | None


class ProjectUpdate(RootModel[ProjectChanges]):
    pass


class ProjectRead(BaseModel):
    id: UUID
    name: str
    theme: ProjectTheme | None
