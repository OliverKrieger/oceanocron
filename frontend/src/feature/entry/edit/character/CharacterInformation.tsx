import { useLayoutEffect, useRef, useState, type SubmitEvent } from 'react'
import { useSaveCharacterMutation } from './useSaveCharacterMutation'
import { useCharacterQuery } from '../../../../hooks/queries/useCharacterQuery'
import { characterTextFields, characterTextKeys, type CharacterDetails, type CharacterTextField } from '../../../../types/character'
import { useWorkspaceModeStore } from '../../../../stores/workspaceModeStore'
import { KeyInformation } from '../../../../components/views/project/KeyInformation'

const inputClass = 'mt-1 block w-full rounded-sm border border-input bg-background px-3 py-2 text-foreground focus-visible:outline-2 focus-visible:outline-ring'

function EditCharacterDialog({ entryId, character, onClose }: {
    entryId: string
    character: CharacterDetails | null
    onClose: () => void
}) {
    const dialog = useRef<HTMLDialogElement>(null)
    const update = useSaveCharacterMutation(entryId)

    useLayoutEffect(() => {
        dialog.current?.showModal()
    }, [])

    function saveCharacter(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        if (update.isPending) return
        const form = new FormData(event.currentTarget)
        const fields = Object.fromEntries(characterTextKeys.map((key) => [
            key, String(form.get(key) ?? '').trim() || null,
        ])) as Record<CharacterTextField, string | null>
        const languages = String(form.get('languages') ?? '').split(',').map((name) => name.trim()).filter(Boolean)
        update.mutate({ ...fields, languages }, { onSuccess: () => dialog.current?.close() })
    }

    return (
        <dialog
            ref={dialog}
            onClose={onClose}
            onCancel={(event) => {
                if (update.isPending) event.preventDefault()
            }}
            aria-labelledby="edit-character-heading"
            className="m-auto max-h-[calc(100%-2rem)] w-[min(620px,calc(100%-2rem))] overflow-y-auto rounded-panel border border-border bg-background p-5 text-foreground shadow-xl backdrop:bg-overlay sm:p-7"
        >
            <form onSubmit={saveCharacter}>
                <h2 id="edit-character-heading" className="mb-4 text-card-title font-medium">Edit character details</h2>
                <fieldset disabled={update.isPending} className="grid min-w-0 gap-4 sm:grid-cols-2">
                    {characterTextKeys.map((key) => (
                        <label key={key} className="min-w-0 text-sm text-muted-foreground">
                            {characterTextFields[key]}
                            <input name={key} defaultValue={character?.[key] ?? ''} className={inputClass} />
                        </label>
                    ))}
                    <label className="min-w-0 text-sm text-muted-foreground sm:col-span-2">
                        Languages (comma-separated)
                        <input name="languages" defaultValue={character?.languages.join(', ') ?? ''} className={inputClass} />
                    </label>
                </fieldset>
                <div className="mt-6 flex flex-wrap justify-end gap-3">
                    <button type="button" className="button-outline" disabled={update.isPending} onClick={() => dialog.current?.close()}>Cancel</button>
                    <button type="submit" className="button-fill" disabled={update.isPending}>
                        {update.isPending ? 'Saving…' : 'Save details'}
                    </button>
                </div>
            </form>
        </dialog>
    )
}

export function CharacterInformation({ entryId }: { entryId: string }) {
    const canEdit = useWorkspaceModeStore((state) => state.mode === 'edit')
    const character = useCharacterQuery(entryId)
    const [editing, setEditing] = useState(false)
    const rows = [{ label: 'Type', value: 'Character' }]

    if (character.data) {
        for (const key of characterTextKeys) {
            const value = character.data[key]
            if (value) rows.push({ label: characterTextFields[key], value })
        }
        if (character.data.languages.length) {
            rows.push({ label: 'Languages', value: character.data.languages.join(', ') })
        }
    }

    return (
        <KeyInformation rows={rows}>
            {character.isError && <button type="button" className="button-outline" onClick={() => void character.refetch()}>Retry loading character details</button>}
            {character.isPending && <p role="status" className="text-sm text-muted-foreground">Loading character details…</p>}
            {canEdit && character.isSuccess && (
                <button type="button" className="button-outline mt-3 text-sm" onClick={() => setEditing(true)}>Edit character details</button>
            )}
            {canEdit && editing && (
                <EditCharacterDialog
                    entryId={entryId}
                    character={character.data ?? null}
                    onClose={() => setEditing(false)}
                />
            )}
        </KeyInformation>
    )
}
