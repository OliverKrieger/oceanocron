from uuid import UUID

from fastapi import APIRouter

from app.schemas.character import CharacterDetails, CharacterRead
from app.schemas.responses import MutationResponse, QueryResponse
from app.services.base import RecordNotFound, RequestSession
from app.services.character import CharacterService

router = APIRouter(prefix="/characters", tags=["characters"])


@router.get("/by-entry/{entry_id}")
async def get_entry_character(
    entry_id: UUID, session: RequestSession
) -> QueryResponse[CharacterRead | None]:
    return QueryResponse(
        content=await CharacterService(session).get_for_entry(entry_id)
    )


@router.put("/by-entry/{entry_id}")
async def replace_entry_character(
    entry_id: UUID, data: CharacterDetails, session: RequestSession
) -> MutationResponse[CharacterRead]:
    character = await CharacterService(session).replace_for_entry(entry_id, data)
    return MutationResponse(content=character)


@router.get("/{character_id}")
async def get_character(
    character_id: UUID, session: RequestSession
) -> QueryResponse[CharacterRead]:
    characters = await CharacterService(session).get([character_id])
    if not characters:
        raise RecordNotFound
    return QueryResponse(content=characters[0])
