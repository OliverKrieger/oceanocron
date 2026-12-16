from collections.abc import AsyncGenerator
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

from app.core.database import database_config
from app.core.settings import settings
from app.models import discover_models
from app.routes.character import router as character_router
from app.routes.entry import router as entry_router
from app.routes.project import router as project_router
from app.schemas.responses import ErrorResponse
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
    responses={422: {"model": ErrorResponse}},
)

app.include_router(project_router, prefix="/api")
app.include_router(entry_router, prefix="/api")
app.include_router(character_router, prefix="/api")


@app.exception_handler(RecordNotFound)
async def record_not_found(request: Request, error: RecordNotFound) -> JSONResponse:
    return JSONResponse(
        status_code=status.HTTP_404_NOT_FOUND,
        content=ErrorResponse(message="Record not found.").model_dump(),
    )


@app.exception_handler(RelatedRecordConflict)
async def related_record_conflict(
    request: Request, error: RelatedRecordConflict
) -> JSONResponse:
    return JSONResponse(
        status_code=status.HTTP_409_CONFLICT,
        content=ErrorResponse(
            message="The operation conflicts with a related record."
        ).model_dump(),
    )


@app.exception_handler(RequestValidationError)
async def invalid_request(
    request: Request, error: RequestValidationError
) -> JSONResponse:
    issue = error.errors()[0]
    field = ".".join(str(part) for part in issue["loc"][1:])
    message = f"{field}: {issue['msg']}" if field else issue["msg"]
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
        content=ErrorResponse(message=message).model_dump(),
    )


@app.get("/api/health")
async def health():
    return {"status": "ok"}
