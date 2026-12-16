from sqlalchemy.ext.asyncio import AsyncSession

from app.models.entry import Entry, EntryType
from app.repositories.managers.entry import EntryManager
from app.schemas.character import CharacterCreate
from app.schemas.entry import EntryCreate, EntryRead, EntryUpdate
from app.services.base import CrudService
from app.services.character import CharacterService


class EntryService(CrudService[Entry, EntryCreate, EntryUpdate, EntryRead]):
    def __init__(self, session: AsyncSession) -> None:
        self.session = session
        self.entry_manager = EntryManager(session)
        super().__init__(self.entry_manager.entries, EntryRead)

    async def create(self, data: EntryCreate) -> EntryRead:
        entry = await super().create(data)
        if data.type == EntryType.CHARACTER:
            await CharacterService(self.session).create(
                CharacterCreate(entry_id=entry.id)
            )
        return entry
