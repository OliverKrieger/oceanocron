from collections.abc import AsyncGenerator
from contextlib import asynccontextmanager

from core.database import database
from core.settings import settings
from fastapi import FastAPI


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncGenerator[None]:
    try:
        yield
    finally:
        await database.dispose()


app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    debug=settings.debug,
    lifespan=lifespan,
)

@app.get("/api/health")
async def health():
    return {"status": "ok"}
