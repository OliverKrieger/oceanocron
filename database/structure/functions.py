from sqlalchemy.ext.asyncio import AsyncConnection
from sqlalchemy.sql import Executable

FUNCTIONS: list[Executable] = []


async def create_functions(connection: AsyncConnection) -> None:
    for statement in FUNCTIONS:
        await connection.execute(statement)
