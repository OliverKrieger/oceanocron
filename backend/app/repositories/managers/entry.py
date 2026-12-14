from sqlalchemy.ext.asyncio import AsyncSession

from app.repositories.entities.entry import EntryRepository


class EntryManager:
    def __init__(self, session: AsyncSession) -> None:
        self.entries = EntryRepository(session)
