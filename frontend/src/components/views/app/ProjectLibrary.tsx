import { useLayoutEffect, useRef, useState } from 'react'
import type { Project } from '../../../hooks/queries/useProjectsQuery'
import { useProjectSelection } from '../../../stores/projectSelection'
import { ManageProjectDialog, type ProjectAction } from './partials/ManageProjectDialog'
import { ProjectCard } from './partials/ProjectCard'

type ProjectLibraryProps = {
	projects: Project[]
}

export function ProjectLibrary({ projects }: ProjectLibraryProps) {
	const selectedProjectId = useProjectSelection((state) => state.selectedProjectId)
	const selectProject = useProjectSelection((state) => state.selectProject)

	const [target, setTarget] = useState<ProjectAction | null>(null)
	const dialog = useRef<HTMLDialogElement>(null)

	useLayoutEffect(() => {
		if (target) dialog.current?.showModal()
	}, [target])

	return (
		<>
			<ul aria-label="Projects" className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(min(100%,210px),1fr))] gap-[18px]">
				{projects.map((project) => (
					<li key={project.id} className="flex min-w-0 flex-col">
						<button
							type="button"
							aria-pressed={project.id === selectedProjectId}
							onClick={() => selectProject(project.id)}
							className="project-card-control"
						>
							<ProjectCard name={project.name} theme={project.theme} />
						</button>
						<div className="mt-2 flex flex-wrap justify-end gap-x-3">
							<button
								type="button"
								aria-label={`Edit ${project.name}`}
								onClick={() => setTarget({ action: 'rename', project })}
								className="cursor-pointer px-1.5 py-1 text-sm text-muted-foreground hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-ring"
							>
								Edit
							</button>
							<button
								type="button"
								aria-label={`Archive ${project.name}`}
								onClick={() => setTarget({ action: 'archive', project })}
								className="cursor-pointer px-1.5 py-1 text-sm text-muted-foreground hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-ring"
							>
								Archive
							</button>
						</div>
					</li>
				))}
			</ul>
			<ManageProjectDialog dialog={dialog} target={target} onClose={() => setTarget(null)} />
		</>
	)
}
