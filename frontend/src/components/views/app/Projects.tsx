import { useRef } from 'react'
import { CreateProjectDialog } from './partials/CreateProjectDialog'
import { useProjectsQuery } from '../../../hooks/queries/useProjectsQuery'
import { EmptyProjects } from './EmptyProjects'
import { ProjectLibrary } from './ProjectLibrary'

export function Projects() {
	const dialog = useRef<HTMLDialogElement>(null)
	const projects = useProjectsQuery()

	function openProjectForm() {
		dialog.current?.showModal()
	}

	return (
		<>
			<main className="mx-auto max-w-[1100px] px-[18px] py-[25px] md:px-12 md:py-9">
				<p className="mb-3 text-[11px] tracking-[2.5px] text-accent uppercase">Your workspace / Project library</p>
				<div className="flex flex-wrap items-center justify-between gap-3">
					<h1 className="text-[32px] leading-tight tracking-tight sm:text-page-title">Your projects</h1>
					<button type="button" className="primary-button" onClick={openProjectForm}>
						<span aria-hidden="true">＋ </span>New project
					</button>
				</div>

				{projects.data ? (
					projects.data.length > 0
						? <ProjectLibrary projects={projects.data} />
						: <EmptyProjects onCreate={openProjectForm} />
				) : projects.isError ? (
					<div className="mt-6 flex flex-wrap items-center gap-3">
						<p role="alert" className="text-error">{projects.error.message}</p>
						<button type="button" className="outline-button" onClick={() => void projects.refetch()}>
							Retry
						</button>
					</div>
				) : (
					<p role="status" className="mt-6 text-muted-foreground">Loading projects…</p>
				)}
			</main>
			<CreateProjectDialog dialog={dialog} />
		</>
	)
}
