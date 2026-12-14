from typing import Annotated, Any, TypedDict
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field, RootModel, with_config

from app.models.entry import EntryType, EntryVisibility
from app.schemas.pagination import PageQuery

EntryMetadata = Annotated[dict[str, Any], Field(serialization_alias="entry_metadata")]


class EntryListQuery(PageQuery):
    project_id: UUID | None = None
    type: EntryType | None = None
    visibility: EntryVisibility | None = None


class EntryCreate(BaseModel):
    model_config = ConfigDict(extra="forbid")

    project_id: UUID | None = None
    type: EntryType = EntryType.NOTE
    title: str
    content: str | None = None
    metadata: EntryMetadata = Field(default_factory=dict)
    visibility: EntryVisibility


@with_config(ConfigDict(extra="forbid"))
class EntryChanges(TypedDict, total=False):
    project_id: UUID | None
    type: EntryType
    title: str
    content: str | None
    metadata: EntryMetadata
    visibility: EntryVisibility


class EntryUpdate(RootModel[EntryChanges]):
    pass


class EntryRead(BaseModel):
    id: UUID
    project_id: UUID | None
    type: EntryType
    title: str
    content: str | None
    metadata: dict[str, Any] = Field(validation_alias="entry_metadata")
    visibility: EntryVisibility
