import { useState, type RefObject, type SubmitEvent } from 'react'
import { useCreateProjectMutation } from '../../../../hooks/mutations/useCreateProjectMutation'

type CreateProjectDialogProps = {
	dialog: RefObject<HTMLDialogElement | null>
}

export function CreateProjectDialog({ dialog }: CreateProjectDialogProps) {
	const [projectName, setProjectName] = useState('')
	const creation = useCreateProjectMutation()

	function resetForm() {
		setProjectName('')
		creation.reset()
	}

	function submitProject(event: SubmitEvent<HTMLFormElement>) {
		event.preventDefault()
		const name = projectName.trim()
		if (name && !creation.isPending) {
			creation.mutate(name, { onSuccess: () => dialog.current?.close() })
		}
	}

	return (
		<dialog
			ref={dialog}
			onClose={resetForm}
			aria-labelledby="new-project-title"
			className="m-auto w-[min(550px,calc(100%-2rem))] border border-border bg-background p-7 text-foreground shadow-xl backdrop:bg-overlay"
			onCancel={(event) => {
				if (creation.isPending) event.preventDefault()
			}}
		>
			<form onSubmit={submitProject}>
				<h2 id="new-project-title" className="mb-3 text-card-title font-medium">New project</h2>
				<label htmlFor="project-name" className="mb-1 block text-[13px] text-muted-foreground">
					Project name
				</label>
				<input
					id="project-name"
					name="name"
					value={projectName}
					onChange={(event) => setProjectName(event.target.value)}
					required
					disabled={creation.isPending}
					className="w-full rounded-sm border border-input bg-background p-2.5 focus-visible:outline-2 focus-visible:outline-ring"
				/>
				{creation.isError && <p role="alert" className="mt-3 text-error">{creation.error.message}</p>}
				<div className="mt-6 flex flex-wrap justify-end gap-3">
					<button type="button" className="outline-button" disabled={creation.isPending} onClick={() => dialog.current?.close()}>
						Cancel
					</button>
					<button type="submit" className="primary-button" disabled={!projectName.trim() || creation.isPending}>
						{creation.isPending ? 'Creating…' : 'Create project'}
					</button>
				</div>
			</form>
		</dialog>
	)
}
