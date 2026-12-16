from pydantic import BaseModel


class QueryResponse[Data](BaseModel):
    content: Data
    message: str | None = None


class MutationResponse[Data](QueryResponse[Data]):
    pass


class Pagination(BaseModel):
    page: int
    page_size: int
    total_items: int
    total_pages: int


class PaginatedQueryResponse[Item](QueryResponse[list[Item]]):
    pagination: Pagination


class PaginatedMutationResponse[Item](MutationResponse[list[Item]]):
    pagination: Pagination


class ErrorResponse(BaseModel):
    content: None = None
    message: str
