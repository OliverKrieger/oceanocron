from uuid import UUID

from sqlalchemy.ext.asyncio import AsyncSession

from app.models.content_block import BlockText, ContentBlock, ContentBlockType
from app.models.entry import Entry, EntryType
from app.repositories.managers.entry import EntryManager
from app.schemas.character import CharacterCreate
from app.schemas.entry import EntryCreate, EntryRead, EntryUpdate
from app.services.base import CrudService
from app.services.character import CharacterService


class EntryService(CrudService[Entry, EntryCreate, EntryUpdate, EntryRead]):
    def __init__(self, session: AsyncSession) -> None:
        self.session = session
        self.entry_manager = EntryManager(session)
        super().__init__(self.entry_manager.entries, EntryRead)

    async def create(self, data: EntryCreate) -> EntryRead:
        record = Entry(
            content_blocks=[], **data.model_dump(by_alias=True, exclude={"content"})
        )
        if data.content is not None:
            record.content_blocks.append(self._text_block(data.content))
        entry = self._read(await self.repository.create(record))
        if data.type == EntryType.CHARACTER:
            await CharacterService(self.session).create(
                CharacterCreate(entry_id=entry.id)
            )
        return entry

    async def update(self, record_id: UUID, data: EntryUpdate) -> EntryRead:
        changes = data.model_dump(by_alias=True, exclude_unset=True)
        changes.pop("content", None)
        record = await self.repository.update(record_id, Entry(**changes))
        if record is not None and "content" in data.root:
            content = data.root["content"]
            block = record.primary_text_block
            if block is None and content is not None:
                await self.entry_manager.entries.add_content_block(
                    record, self._text_block(content)
                )
            elif block is not None:
                payload = BlockText(content=content) if content is not None else None
                await self.entry_manager.entries.set_block_text(block, payload)
        return self._read(record)

    @staticmethod
    def _text_block(content: str) -> ContentBlock:
        return ContentBlock(
            type=ContentBlockType.TEXT.value, text=BlockText(content=content)
        )
