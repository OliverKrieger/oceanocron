import { FiArrowLeft } from 'react-icons/fi'
import { useEntryQuery } from '../../../hooks/queries/useEntryQuery'
import { entryPresentation } from '../../../types/entry'
import { CharacterInformation } from '../../../feature/entry/edit/character/CharacterInformation'
import { EntryContent } from '../../../feature/entry/edit/EntryContent'
import { KeyInformation } from './KeyInformation'

export function ProjectEntry({ projectId, entryId, onBack }: {
    projectId: string
    entryId: string
    onBack: () => void
}) {
    const { data: entry, isError, refetch } = useEntryQuery(entryId)

    return (
        <>
            <button type="button" className="button-ghost -ml-2 px-2 text-accent" onClick={onBack}>
                <FiArrowLeft aria-hidden="true" /> Back to entries
            </button>
            {!entry && isError ? (
                <button type="button" className="button-outline mt-4" onClick={() => void refetch()}>Retry loading entry</button>
            ) : !entry ? (
                <p role="status" className="mt-4 text-muted-foreground">Loading entry…</p>
            ) : entry.project_id !== projectId ? (
                <p role="alert" className="mt-4 text-error">Entry unavailable in this project.</p>
            ) : (
                <>
                    <div className="mt-4 mb-6">
                        <p className="mb-2 text-xs tracking-widest text-accent uppercase">{entryPresentation[entry.type].label}</p>
                        <h1 className="text-[32px] leading-tight wrap-break-word sm:text-page-title">{entry.title}</h1>
                    </div>
                    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(13rem,24%)] xl:gap-8">
                        <EntryContent entry={entry} />
                        {entry.type === 'character'
                            ? <CharacterInformation entryId={entry.id} />
                            : <KeyInformation rows={[{ label: 'Type', value: entryPresentation[entry.type].label }]} />}
                    </div>
                </>
            )}
        </>
    )
}
