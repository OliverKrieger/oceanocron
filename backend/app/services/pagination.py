from pydantic import BaseModel

from app.models.core import Base
from app.repositories.base import BaseRepository
from app.schemas.pagination import PageQuery
from app.schemas.responses import PaginatedQueryResponse, Pagination


class PaginationService[Model: Base, Read: BaseModel]:
    def __init__(
        self, repository: BaseRepository[Model], read_schema: type[Read]
    ) -> None:
        self.repository = repository
        self.read_schema = read_schema

    async def list(self, query: PageQuery) -> PaginatedQueryResponse[Read]:
        records, total_items = await self.repository.list(
            limit=query.page_size,
            offset=(query.page - 1) * query.page_size,
            filters=query.model_dump(exclude={"page", "page_size"}, exclude_none=True),
        )
        return PaginatedQueryResponse[Read](
            content=[
                self.read_schema.model_validate(record, from_attributes=True)
                for record in records
            ],
            pagination=Pagination(
                page=query.page,
                page_size=query.page_size,
                total_items=total_items,
                total_pages=(total_items + query.page_size - 1) // query.page_size,
            ),
        )
