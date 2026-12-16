from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


class CharacterDetails(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    full_name: str | None = None
    race: str | None = None
    date_of_birth: str | None = None
    height: str | None = None
    eye_colour: str | None = None
    hair_colour: str | None = None
    languages: list[str] = Field(default_factory=list)
    occupation: str | None = None
    first_appearance: str | None = None
    status: str | None = None
    affiliation: str | None = None


class CharacterCreate(CharacterDetails):
    entry_id: UUID | None = None


class CharacterRead(CharacterDetails):
    id: UUID
    entry_id: UUID | None
