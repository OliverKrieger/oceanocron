import type { RefObject, SubmitEvent } from 'react'
import { useManageProjectMutation } from '../../../../hooks/mutations/useManageProjectMutation'
import type { Project } from '../../../../hooks/queries/useProjectsQuery'

export type ProjectAction = {
	action: 'rename' | 'archive'
	project: Project
}

type ManageProjectDialogProps = {
	dialog: RefObject<HTMLDialogElement | null>
	target: ProjectAction | null
	onClose: () => void
}

export function ManageProjectDialog({ dialog, target, onClose }: ManageProjectDialogProps) {
	const mutation = useManageProjectMutation()
	const renaming = target?.action === 'rename'

	function submit(event: SubmitEvent<HTMLFormElement>) {
		event.preventDefault()
		if (!target || mutation.isPending) return

		const { action, project: { id } } = target
		const close = { onSuccess: () => dialog.current?.close() }
		if (action === 'archive') {
			mutation.mutate({ action, id }, close)
		} else {
			const nextName = String(new FormData(event.currentTarget).get('name') ?? '').trim()
			if (nextName) mutation.mutate({ action, id, name: nextName }, close)
		}
	}

	return (
		<dialog
			ref={dialog}
			aria-labelledby="manage-project-title"
			onClose={() => {
				onClose()
				mutation.reset()
			}}
			onCancel={(event) => {
				if (mutation.isPending) event.preventDefault()
			}}
			className="m-auto w-[min(460px,calc(100%-2rem))] rounded-panel border border-border bg-background p-6 text-foreground shadow-xl backdrop:bg-overlay motion-safe:open:animate-slide-in-from-bottom motion-safe:open:backdrop:animate-fade-in"
		>
			{target && (
				<form onSubmit={submit}>
					<h2 id="manage-project-title" className="mb-3 text-card-title font-medium">
						{renaming ? 'Edit project' : 'Archive project'}
					</h2>
					{renaming ? (
						<label className="block text-muted-foreground">
							Project name
							<input
								name="name"
								defaultValue={target.project.name}
								pattern={'.*\\S.*'}
								required
								disabled={mutation.isPending}
								className="mt-1 block w-full rounded-sm border border-input bg-background p-2.5 text-foreground focus-visible:outline-2 focus-visible:outline-ring"
							/>
						</label>
					) : (
						<p className="wrap-anywhere text-muted-foreground">
							Archive <strong>{target.project.name}</strong>? It will be hidden from your project library.
						</p>
					)}
					{mutation.isError && <p role="alert" className="mt-3 text-error">{mutation.error.message}</p>}
					<div className="mt-6 flex flex-wrap justify-end gap-3">
						<button type="button" className="button-outline" disabled={mutation.isPending} onClick={() => dialog.current?.close()}>
							Cancel
						</button>
						<button type="submit" className="button-fill" disabled={mutation.isPending}>
							{renaming ? 'Save name' : 'Archive project'}
						</button>
					</div>
				</form>
			)}
		</dialog>
	)
}
