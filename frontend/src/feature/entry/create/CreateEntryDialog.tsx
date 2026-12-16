import { useLayoutEffect, useRef, useState, type SubmitEvent } from 'react'
import { useCreateEntryMutation } from './useCreateEntryMutation'
import type { CreatableEntryType, Entry } from '../../../types/entry'

const inputClass = 'mt-1 block w-full rounded-sm border border-input bg-background px-3 py-2 text-foreground focus-visible:outline-2 focus-visible:outline-ring'
const fieldClass = 'block text-sm text-muted-foreground'

type CreateEntryDialogProps = {
    projectId: string
    type: CreatableEntryType
    onClose: () => void
    onCreated: (entry: Entry) => void
}

export function CreateEntryDialog({ projectId, type, onClose, onCreated }: CreateEntryDialogProps) {
    const dialog = useRef<HTMLDialogElement>(null)
    const [title, setTitle] = useState('')
    const creation = useCreateEntryMutation(projectId)

    useLayoutEffect(() => {
        dialog.current?.showModal()
    }, [])

    function submitEntry(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        if (!title.trim() || creation.isPending) return

        creation.mutate({ title: title.trim(), type }, {
            onSuccess: (created) => {
                dialog.current?.close()
                onCreated(created)
            },
        })
    }

    return (
        <dialog
            ref={dialog}
            onClose={onClose}
            onCancel={(event) => {
                if (creation.isPending) event.preventDefault()
            }}
            aria-labelledby="new-entry-title"
            className="m-auto max-h-[calc(100%-2rem)] w-[min(550px,calc(100%-2rem))] overflow-y-auto rounded-panel border border-border bg-background p-5 text-foreground shadow-xl backdrop:bg-overlay sm:p-7 motion-safe:open:animate-slide-in-from-bottom"
        >
            <form onSubmit={submitEntry}>
                <h2 id="new-entry-title" className="mb-4 text-card-title font-medium">New {type}</h2>
                <fieldset disabled={creation.isPending} className="grid min-w-0 gap-4">
                    <label className={fieldClass}>
                        Name
                        <input name="title" className={inputClass} value={title} onChange={(event) => setTitle(event.target.value)} required />
                    </label>
                </fieldset>
                <div className="mt-6 flex flex-wrap justify-end gap-3">
                    <button type="button" className="button-outline" disabled={creation.isPending} onClick={() => dialog.current?.close()}>
                        Cancel
                    </button>
                    <button type="submit" className="button-fill" disabled={!title.trim() || creation.isPending}>
                        {creation.isPending ? 'Creating…' : `Create ${type}`}
                    </button>
                </div>
            </form>
        </dialog>
    )
}
