from sqlalchemy.ext.asyncio import AsyncSession

from app.repositories.entities.project import ProjectRepository


class ProjectManager:
    def __init__(self, session: AsyncSession) -> None:
        self.projects = ProjectRepository(session)
