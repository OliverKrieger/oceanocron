from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, Query, status

from app.schemas.pagination import Page
from app.schemas.project import (
    ProjectCreate,
    ProjectListQuery,
    ProjectRead,
    ProjectUpdate,
)
from app.services.base import RecordNotFound, RequestSession
from app.services.project import ProjectService

router = APIRouter(prefix="/projects", tags=["projects"])


@router.post("", status_code=status.HTTP_201_CREATED)
async def create_project(data: ProjectCreate, session: RequestSession) -> ProjectRead:
    return await ProjectService(session).create(data)


@router.get("")
async def list_projects(
    query: Annotated[ProjectListQuery, Query()], session: RequestSession
) -> Page[ProjectRead]:
    return await ProjectService(session).list(query)


@router.get("/{project_id}")
async def get_project(project_id: UUID, session: RequestSession) -> ProjectRead:
    projects = await ProjectService(session).get([project_id])
    if not projects:
        raise RecordNotFound
    return projects[0]


@router.patch("/{project_id}")
async def update_project(
    project_id: UUID, data: ProjectUpdate, session: RequestSession
) -> ProjectRead:
    return await ProjectService(session).update(project_id, data)


@router.post("/{project_id}/archive", status_code=status.HTTP_204_NO_CONTENT)
async def archive_project(project_id: UUID, session: RequestSession) -> None:
    await ProjectService(session).archive(project_id)


@router.delete("/{project_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_project(project_id: UUID, session: RequestSession) -> None:
    await ProjectService(session).delete(project_id)
