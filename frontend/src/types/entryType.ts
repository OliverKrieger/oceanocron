// Keep these values in sync with EntryType in backend/app/models/entry.py.
export const entryTypes = [
    'note',
    'character',
    'lore',
    'event',
    'group',
    'location',
    'belief',
] as const

export type EntryType = (typeof entryTypes)[number]
