from typing import Final

from sqlalchemy.ext.asyncio import async_sessionmaker, create_async_engine

from app.schemas.core.database import DatabaseSettings


class DatabaseConfig:
    """Create an async engine and sessions from database or application settings."""

    def __init__(self, settings: DatabaseSettings) -> None:
        self.engine = create_async_engine(settings.sqlalchemy_url())
        self.session_factory = async_sessionmaker(self.engine, expire_on_commit=False)

    async def dispose(self) -> None:
        """Release pooled connections."""
        await self.engine.dispose()


database_config: Final[DatabaseConfig] = DatabaseConfig(DatabaseSettings())
