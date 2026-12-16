from uuid import UUID

from sqlalchemy.ext.asyncio import AsyncSession

from app.models.character import Character
from app.repositories.managers.character import CharacterManager
from app.schemas.character import CharacterCreate, CharacterDetails, CharacterRead
from app.services.base import CrudService


class CharacterService(
    CrudService[Character, CharacterCreate, CharacterDetails, CharacterRead]
):
    def __init__(self, session: AsyncSession) -> None:
        self.character_manager = CharacterManager(session)
        super().__init__(self.character_manager.characters, CharacterRead)

    async def get_for_entry(self, entry_id: UUID) -> CharacterRead | None:
        character = await self.character_manager.characters.get_for_entry(entry_id)
        return self._read(character) if character is not None else None

    async def replace_for_entry(
        self, entry_id: UUID, data: CharacterDetails
    ) -> CharacterRead:
        character = Character(entry_id=entry_id, **data.model_dump())
        return self._read(
            await self.character_manager.characters.replace_for_entry(character)
        )
