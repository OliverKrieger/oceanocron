from app.models.core import Base
from definitions import SEED_STATEMENTS
from sqlalchemy.ext.asyncio import AsyncConnection
from sqlalchemy.schema import CreateSchema

from .extensions import create_extensions
from .functions import create_functions


async def create_schemas(connection: AsyncConnection) -> None:
    schemas = {
        table.schema
        for table in Base.metadata.tables.values()
        if table.schema is not None
    }
    for schema in sorted(schemas):
        await connection.execute(CreateSchema(schema, if_not_exists=True))


async def create_tables(connection: AsyncConnection) -> None:
    await connection.run_sync(Base.metadata.create_all)


async def create_structure(connection: AsyncConnection) -> None:
    await create_extensions(connection)
    await create_functions(connection)
    await create_schemas(connection)
    await create_tables(connection)


async def seed_data(connection: AsyncConnection) -> None:
    for statement in SEED_STATEMENTS:
        await connection.execute(statement)
