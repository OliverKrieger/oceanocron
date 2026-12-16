from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, Query, status

from app.schemas.project import (
    ProjectCreate,
    ProjectListQuery,
    ProjectRead,
    ProjectUpdate,
)
from app.schemas.responses import (
    MutationResponse,
    PaginatedQueryResponse,
    QueryResponse,
)
from app.services.base import RecordNotFound, RequestSession
from app.services.project import ProjectService

router = APIRouter(prefix="/projects", tags=["projects"])


@router.post("", status_code=status.HTTP_201_CREATED)
async def create_project(
    data: ProjectCreate, session: RequestSession
) -> MutationResponse[ProjectRead]:
    return MutationResponse(content=await ProjectService(session).create(data))


@router.get("")
async def list_projects(
    query: Annotated[ProjectListQuery, Query()], session: RequestSession
) -> PaginatedQueryResponse[ProjectRead]:
    return await ProjectService(session).list(query)


@router.get("/{project_id}")
async def get_project(
    project_id: UUID, session: RequestSession
) -> QueryResponse[ProjectRead]:
    projects = await ProjectService(session).get([project_id])
    if not projects:
        raise RecordNotFound
    return QueryResponse(content=projects[0])


@router.patch("/{project_id}")
async def update_project(
    project_id: UUID, data: ProjectUpdate, session: RequestSession
) -> MutationResponse[ProjectRead]:
    return MutationResponse(
        content=await ProjectService(session).update(project_id, data)
    )


@router.post("/{project_id}/archive")
async def archive_project(
    project_id: UUID, session: RequestSession
) -> MutationResponse[None]:
    await ProjectService(session).archive(project_id)
    return MutationResponse(content=None)


@router.delete("/{project_id}")
async def delete_project(
    project_id: UUID, session: RequestSession
) -> MutationResponse[None]:
    await ProjectService(session).delete(project_id)
    return MutationResponse(content=None)
