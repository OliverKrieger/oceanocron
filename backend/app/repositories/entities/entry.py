from sqlalchemy.ext.asyncio import AsyncSession

from app.models.content_block import BlockText, ContentBlock
from app.models.entry import Entry
from app.repositories.base import BaseRepository


class EntryRepository(BaseRepository[Entry]):
    def __init__(self, session: AsyncSession) -> None:
        super().__init__(session, Entry)

    async def add_content_block(self, entry: Entry, block: ContentBlock) -> None:
        entry.content_blocks.append(block)
        await self.session.flush()

    async def set_block_text(
        self, block: ContentBlock, payload: BlockText | None
    ) -> None:
        if payload is None or block.text is None:
            block.text = payload
        else:
            block.text.content = payload.content
        await self.session.flush()
