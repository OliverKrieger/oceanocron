import type { IconType } from 'react-icons'
import { FiBookOpen, FiCalendar, FiFileText, FiMapPin, FiStar, FiUser, FiUsers } from 'react-icons/fi'
import type { EntryType } from './entryType'

export const entryPresentation = {
    note: { label: 'Note', plural: 'Notes', icon: FiFileText },
    character: { label: 'Character', plural: 'Characters', icon: FiUser },
    lore: { label: 'Lore', plural: 'Lore', icon: FiBookOpen },
    event: { label: 'Event', plural: 'Events', icon: FiCalendar },
    group: { label: 'Group', plural: 'Groups', icon: FiUsers },
    location: { label: 'Location', plural: 'Locations', icon: FiMapPin },
    belief: { label: 'Belief', plural: 'Beliefs', icon: FiStar },
} satisfies Record<EntryType, { label: string; plural: string; icon: IconType }>

export type CreatableEntryType = Extract<EntryType, 'note' | 'character'>
export type EntryVisibility = 'all' | 'ownerOnly'

export type Entry = {
    id: string
    project_id: string | null
    type: EntryType
    title: string
    content: string | null
    metadata: Record<string, unknown>
    visibility: EntryVisibility
}
