import { useState, type SubmitEvent } from 'react'
import { useUpdateEntryMutation } from './useUpdateEntryMutation'
import { useWorkspaceModeStore } from '../../../stores/workspaceModeStore'
import type { Entry } from '../../../types/entry'

export function EntryContent({ entry }: { entry: Entry }) {
    const [editing, setEditing] = useState(false)
    const canEdit = useWorkspaceModeStore((state) => state.mode === 'edit')
    const showEditor = canEdit && editing
    const update = useUpdateEntryMutation(entry)

    function saveContent(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        if (!canEdit || update.isPending) return
        const content = String(new FormData(event.currentTarget).get('content') ?? '')
        update.mutate(content.trim() ? content : null, { onSuccess: () => setEditing(false) })
    }

    return (
        <section aria-labelledby="entry-content-heading" className="min-w-0">
            <div className="mb-3 flex items-center justify-between gap-3">
                <h2 id="entry-content-heading" className="text-card-title font-medium">Content</h2>
                {canEdit && !editing && (
                    <button type="button" className="button-outline" onClick={() => setEditing(true)}>
                        {entry.content ? 'Edit content' : 'Start writing'}
                    </button>
                )}
            </div>
            {editing && (
                <form hidden={!showEditor} onSubmit={saveContent}>
                    <textarea
                        aria-labelledby="entry-content-heading"
                        name="content"
                        rows={12}
                        autoFocus
                        defaultValue={entry.content ?? ''}
                        disabled={update.isPending}
                        className="block w-full rounded-panel border border-input bg-background p-3 focus-visible:outline-2 focus-visible:outline-ring"
                    />
                    <div className="mt-4 flex flex-wrap justify-end gap-3">
                        <button type="button" className="button-outline" disabled={update.isPending} onClick={() => {
                            update.reset()
                            setEditing(false)
                        }}>Cancel</button>
                        <button type="submit" className="button-fill" disabled={update.isPending}>
                            {update.isPending ? 'Saving…' : 'Save content'}
                        </button>
                    </div>
                </form>
            )}
            {!showEditor && (entry.content ? (
                <p className="text-[17px] leading-relaxed wrap-break-word whitespace-pre-wrap">{entry.content}</p>
            ) : (
                <p className="text-muted-foreground">No content yet.</p>
            ))}
        </section>
    )
}
