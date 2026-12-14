from sqlalchemy.ext.asyncio import AsyncSession

from app.models.entry import Entry
from app.repositories.base import BaseRepository


class EntryRepository(BaseRepository[Entry]):
    def __init__(self, session: AsyncSession) -> None:
        super().__init__(session, Entry)
