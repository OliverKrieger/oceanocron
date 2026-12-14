from typing import TypedDict
from uuid import UUID

from pydantic import BaseModel, ConfigDict, RootModel, with_config

from app.schemas.pagination import PageQuery


class ProjectListQuery(PageQuery):
    name: str | None = None


class ProjectCreate(BaseModel):
    model_config = ConfigDict(extra="forbid")

    name: str


@with_config(ConfigDict(extra="forbid"))
class ProjectChanges(TypedDict, total=False):
    name: str


class ProjectUpdate(RootModel[ProjectChanges]):
    pass


class ProjectRead(BaseModel):
    id: UUID
    name: str
