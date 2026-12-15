import { useId, useState, type RefObject, type SubmitEvent } from 'react'
import { useCreateProjectMutation } from '../../../../hooks/mutations/useCreateProjectMutation'
import type { ProjectTheme } from '../../../../hooks/queries/useProjectsQuery'
import { ProjectCard } from './ProjectCard'

const templates = [
	{ theme: null, example: 'Untitled World' },
	{ theme: 'sci-fi', example: 'EFTV' },
	{ theme: 'fantasy', example: 'Shattered Crown' },
] as const

type CreateProjectDialogProps = {
	dialog: RefObject<HTMLDialogElement | null>
}

export function CreateProjectDialog({ dialog }: CreateProjectDialogProps) {
	const [projectName, setProjectName] = useState('')
	const [theme, setTheme] = useState<ProjectTheme | null>(null)
	const templateId = useId()
	const creation = useCreateProjectMutation()

	function resetForm() {
		setProjectName('')
		setTheme(null)
		creation.reset()
	}

	function submitProject(event: SubmitEvent<HTMLFormElement>) {
		event.preventDefault()
		const name = projectName.trim()
		if (name && !creation.isPending) {
			creation.mutate({ name, theme }, { onSuccess: () => dialog.current?.close() })
		}
	}

	return (
		<dialog
			ref={dialog}
			onClose={resetForm}
			aria-labelledby="new-project-title"
			className="m-auto max-h-[calc(100%-2rem)] w-[min(680px,calc(100%-2rem))] overflow-y-auto border border-border bg-background p-7 text-foreground shadow-xl backdrop:bg-overlay motion-safe:open:animate-slide-in-from-bottom motion-safe:open:backdrop:animate-fade-in"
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
				<fieldset className="mt-5" disabled={creation.isPending}>
					<legend className="mb-2 text-[13px] text-muted-foreground">Project template</legend>
					<div className="grid gap-3 sm:grid-cols-3">
						{templates.map(({ theme: option, example }) => (
							<label key={example} className="project-card-control template-option">
								<input
									type="radio"
									name="theme"
									value={option ?? ''}
									checked={theme === option}
									onChange={() => setTheme(option)}
									aria-labelledby={templateId + (option ?? 'none')}
									className="template-radio"
								/>
								<ProjectCard name={example} theme={option} themeLabelId={templateId + (option ?? 'none')} />
							</label>
						))}
					</div>
				</fieldset>
				{creation.isError && <p role="alert" className="mt-3 text-error">{creation.error.message}</p>}
				<div className="mt-6 flex flex-wrap justify-end gap-3">
					<button type="button" className="button-outline" disabled={creation.isPending} onClick={() => dialog.current?.close()}>
						Cancel
					</button>
					<button type="submit" className="button-fill" disabled={!projectName.trim() || creation.isPending}>
						{creation.isPending ? 'Creating…' : 'Create project'}
					</button>
				</div>
			</form>
		</dialog>
	)
}
