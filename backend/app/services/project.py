from sqlalchemy.ext.asyncio import AsyncSession

from app.models.project import Project
from app.repositories.managers.project import ProjectManager
from app.schemas.project import ProjectCreate, ProjectRead, ProjectUpdate
from app.services.base import CrudService


class ProjectService(CrudService[Project, ProjectCreate, ProjectUpdate, ProjectRead]):
    def __init__(self, session: AsyncSession) -> None:
        self.project_manager = ProjectManager(session)
        super().__init__(self.project_manager.projects, ProjectRead)
