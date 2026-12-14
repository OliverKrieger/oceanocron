from pydantic import BaseModel, ConfigDict, Field


class PageQuery(BaseModel):
    model_config = ConfigDict(extra="forbid")

    page: int = Field(default=1, ge=1)
    page_size: int = Field(default=50, ge=1, le=200)


class Page[Read: BaseModel](BaseModel):
    items: list[Read]
    page: int
    page_size: int
    total_items: int
    total_pages: int
