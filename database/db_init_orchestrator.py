from argparse import ArgumentParser
from asyncio import run, sleep, timeout

from app.core.database import database_config
from app.models import discover_models
from sqlalchemy import text
from sqlalchemy.exc import OperationalError
from structure.workflows import create_structure, seed_data


async def wait_for_database() -> None:
    print("Waiting for PostgreSQL.", flush=True)
    async with timeout(60):
        while True:
            try:
                async with database_config.engine.connect() as connection:
                    await connection.execute(text("SELECT 1"))
                return
            except OperationalError:
                await sleep(1)


async def initialize_database(workflow: str) -> None:
    try:
        discover_models()
        await wait_for_database()
        if workflow in ("all", "structure"):
            async with database_config.engine.begin() as connection:
                await create_structure(connection)
        if workflow in ("all", "seed"):
            async with database_config.engine.begin() as connection:
                await seed_data(connection)
    finally:
        await database_config.dispose()


def main() -> None:
    parser = ArgumentParser(description="Initialize the Oceanocron database.")
    parser.add_argument(
        "workflow", nargs="?", choices=("all", "structure", "seed"), default="all"
    )
    run(initialize_database(parser.parse_args().workflow))


if __name__ == "__main__":
    main()
