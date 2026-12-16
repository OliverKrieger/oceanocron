from collections.abc import AsyncIterator, Sequence
from typing import Annotated
from uuid import UUID

from fastapi import Depends
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import database_config
from app.models.core import Base
from app.repositories.base import BaseRepository, ForeignKeyConflict, transaction
from app.schemas.pagination import PageQuery
from app.schemas.responses import PaginatedQueryResponse
from app.services.pagination import PaginationService


class RecordNotFound(Exception):
    """The requested record does not exist."""


class RelatedRecordConflict(Exception):
    """The operation conflicts with a related record."""


class BaseService:
    @staticmethod
    async def request_session() -> AsyncIterator[AsyncSession]:
        try:
            async with transaction(database_config.session_factory) as session:
                yield session
        except ForeignKeyConflict as error:
            raise RelatedRecordConflict from error


RequestSession = Annotated[
    AsyncSession, Depends(BaseService.request_session, scope="function")
]


class CrudService[Model: Base, Create: BaseModel, Update: BaseModel, Read: BaseModel](
    BaseService
):
    def __init__(
        self, repository: BaseRepository[Model], read_schema: type[Read]
    ) -> None:
        self.repository = repository
        self.read_schema = read_schema
        self.pagination = PaginationService(repository, read_schema)

    async def create(self, data: Create) -> Read:
        record = self.repository.model(**data.model_dump(by_alias=True))
        return self._read(await self.repository.create(record))

    async def get(self, record_ids: Sequence[UUID]) -> list[Read]:
        return [self._read(record) for record in await self.repository.get(record_ids)]

    async def list(self, query: PageQuery) -> PaginatedQueryResponse[Read]:
        return await self.pagination.list(query)

    async def update(self, record_id: UUID, data: Update) -> Read:
        changes = self.repository.model(
            **data.model_dump(by_alias=True, exclude_unset=True)
        )
        return self._read(await self.repository.update(record_id, changes))

    async def archive(self, record_id: UUID) -> None:
        if await self.repository.archive(record_id) is None:
            raise RecordNotFound

    async def delete(self, record_id: UUID) -> None:
        if not await self.repository.delete(record_id):
            raise RecordNotFound

    def _read(self, record: Model | None) -> Read:
        if record is None:
            raise RecordNotFound
        return self.read_schema.model_validate(record, from_attributes=True)
