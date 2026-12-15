from collections.abc import AsyncGenerator, Mapping, Sequence
from contextlib import asynccontextmanager
from typing import Any, cast
from uuid import UUID

from psycopg.errors import ForeignKeyViolation
from sqlalchemy import func, inspect, select, true
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker
from sqlalchemy.orm import aliased
from sqlalchemy.sql.elements import KeyedColumnElement

from app.core.types import RecordStatus
from app.models.core import Base, StatusModel


class ForeignKeyConflict(Exception):
    """A write conflicts with a related record."""


@asynccontextmanager
async def transaction(
    session_factory: async_sessionmaker[AsyncSession],
) -> AsyncGenerator[AsyncSession]:
    try:
        async with session_factory.begin() as session:
            yield session
    except IntegrityError as error:
        if isinstance(error.orig, ForeignKeyViolation):
            raise ForeignKeyConflict from error
        raise


class BaseRepository[Model: Base]:
    """CRUD for ORM models with a single UUID primary key."""

    def __init__(self, session: AsyncSession, model: type[Model]) -> None:
        self.session = session
        self.model = model

    async def create(self, record: Model) -> Model:
        self.session.add(record)
        await self.session.flush()
        return record

    async def list(
        self, *, limit: int, offset: int, filters: Mapping[str, Any]
    ) -> tuple[list[Model], int]:
        (primary_key,) = inspect(self.model).primary_key
        matching = select(self.model).filter_by(**filters)
        page = matching.order_by(primary_key).limit(limit).offset(offset).subquery()
        page_model = aliased(self.model, page)
        totals = matching.with_only_columns(
            func.count().label("total_items"), maintain_column_froms=True
        ).subquery()
        # Keep the count and rows on the same snapshot, even for an empty page.
        statement = (
            select(page_model, totals.c.total_items)
            .select_from(totals.outerjoin(page, true()))
            .order_by(page.corresponding_column(cast(KeyedColumnElement, primary_key)))
        )
        rows = (await self.session.execute(statement)).all()
        return [record for record, _ in rows if record is not None], rows[0][1]

    async def get(self, record_ids: Sequence[UUID]) -> Sequence[Model]:
        """Return matching records once each, in primary key order."""
        if not record_ids:
            return []
        (primary_key,) = inspect(self.model).primary_key
        statement = (
            select(self.model).where(primary_key.in_(record_ids)).order_by(primary_key)
        )
        return (await self.session.scalars(statement)).all()

    async def update(self, record_id: UUID, changes: Model) -> Model | None:
        record = await self.session.get(self.model, record_id, with_for_update=True)
        if record is None:
            return None

        state = inspect(changes)
        # Only copy mapped columns present on the transient patch object.
        for column in state.mapper.column_attrs:
            if column.key in state.dict:
                setattr(record, column.key, state.dict[column.key])
        await self.session.flush()
        return record

    async def archive(self, record_id: UUID) -> Model | None:
        if not issubclass(self.model, StatusModel):
            raise TypeError(f"{self.model.__name__} does not support archiving")

        changes = self.model(status=RecordStatus.ARCHIVED.value)
        return await self.update(record_id, changes)

    async def delete(self, record_id: UUID) -> bool:
        record = await self.session.get(self.model, record_id, with_for_update=True)
        if record is None:
            return False

        await self.session.delete(record)
        await self.session.flush()
        return True
