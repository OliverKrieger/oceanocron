from collections.abc import AsyncGenerator
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request, status
from fastapi.responses import JSONResponse

from app.core.database import database_config
from app.core.settings import settings
from app.models import discover_models
from app.routes.entry import router as entry_router
from app.routes.project import router as project_router
from app.services.base import RecordNotFound, RelatedRecordConflict


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncGenerator[None]:
    try:
        yield
    finally:
        await database_config.dispose()


discover_models()

app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    debug=settings.debug,
    lifespan=lifespan,
)

app.include_router(project_router, prefix="/api")
app.include_router(entry_router, prefix="/api")


@app.exception_handler(RecordNotFound)
async def record_not_found(request: Request, error: RecordNotFound) -> JSONResponse:
    return JSONResponse(
        status_code=status.HTTP_404_NOT_FOUND,
        content={"detail": "Record not found."},
    )


@app.exception_handler(RelatedRecordConflict)
async def related_record_conflict(
    request: Request, error: RelatedRecordConflict
) -> JSONResponse:
    return JSONResponse(
        status_code=status.HTTP_409_CONFLICT,
        content={"detail": "The operation conflicts with a related record."},
    )


@app.get("/api/health")
async def health():
    return {"status": "ok"}
