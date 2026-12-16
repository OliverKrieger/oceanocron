from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, Query, status

from app.schemas.entry import EntryCreate, EntryListQuery, EntryRead, EntryUpdate
from app.schemas.responses import (
    MutationResponse,
    PaginatedQueryResponse,
    QueryResponse,
)
from app.services.base import RecordNotFound, RequestSession
from app.services.entry import EntryService

router = APIRouter(prefix="/entries", tags=["entries"])


@router.post("", status_code=status.HTTP_201_CREATED)
async def create_entry(
    data: EntryCreate, session: RequestSession
) -> MutationResponse[EntryRead]:
    return MutationResponse(content=await EntryService(session).create(data))


@router.get("")
async def list_entries(
    query: Annotated[EntryListQuery, Query()], session: RequestSession
) -> PaginatedQueryResponse[EntryRead]:
    return await EntryService(session).list(query)


@router.get("/{entry_id}")
async def get_entry(
    entry_id: UUID, session: RequestSession
) -> QueryResponse[EntryRead]:
    entries = await EntryService(session).get([entry_id])
    if not entries:
        raise RecordNotFound
    return QueryResponse(content=entries[0])


@router.patch("/{entry_id}")
async def update_entry(
    entry_id: UUID, data: EntryUpdate, session: RequestSession
) -> MutationResponse[EntryRead]:
    return MutationResponse(content=await EntryService(session).update(entry_id, data))


@router.delete("/{entry_id}")
async def delete_entry(
    entry_id: UUID, session: RequestSession
) -> MutationResponse[None]:
    await EntryService(session).delete(entry_id)
    return MutationResponse(content=None)
