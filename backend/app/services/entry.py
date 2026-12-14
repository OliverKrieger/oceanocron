from sqlalchemy.ext.asyncio import AsyncSession

from app.models.entry import Entry
from app.repositories.managers.entry import EntryManager
from app.schemas.entry import EntryCreate, EntryRead, EntryUpdate
from app.services.base import CrudService


class EntryService(CrudService[Entry, EntryCreate, EntryUpdate, EntryRead]):
    def __init__(self, session: AsyncSession) -> None:
        self.entry_manager = EntryManager(session)
        super().__init__(self.entry_manager.entries, EntryRead)
