from sqlalchemy.ext.asyncio import AsyncConnection

EXTENSIONS: list[str] = []


async def create_extensions(connection: AsyncConnection) -> None:
    for name in EXTENSIONS:
        identifier = connection.dialect.identifier_preparer.quote_identifier(name)
        await connection.exec_driver_sql(f"CREATE EXTENSION IF NOT EXISTS {identifier}")
