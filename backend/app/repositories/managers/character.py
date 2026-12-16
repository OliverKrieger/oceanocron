from sqlalchemy.ext.asyncio import AsyncSession

from app.repositories.entities.character import CharacterRepository


class CharacterManager:
    def __init__(self, session: AsyncSession) -> None:
        self.characters = CharacterRepository(session)
