from uuid import UUID

from sqlalchemy import select
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.character import Character
from app.repositories.base import BaseRepository


class CharacterRepository(BaseRepository[Character]):
    def __init__(self, session: AsyncSession) -> None:
        super().__init__(session, Character)

    async def get_for_entry(self, entry_id: UUID) -> Character | None:
        statement = select(Character).where(Character.entry_id == entry_id)
        return await self.session.scalar(statement)

    async def replace_for_entry(self, character: Character) -> Character:
        details = {
            column.key: getattr(character, column.key)
            for column in Character.__table__.columns
            if column.key not in {"id", "entry_id"}
        }
        statement = (
            insert(Character)
            .values(entry_id=character.entry_id, **details)
            .on_conflict_do_update(index_elements=[Character.entry_id], set_=details)
            .returning(Character)
        )
        return (await self.session.scalars(statement)).one()
