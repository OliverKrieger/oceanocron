import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { FiArchive, FiEdit2, FiMoreHorizontal } from 'react-icons/fi'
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
	const [openProjectId, setOpenProjectId] = useState<Project['id'] | null>(null)
	const openActions = useRef<HTMLDivElement>(null)

	useEffect(() => {
		if (openProjectId === null) return

		function closeOnOutsidePress(event: PointerEvent) {
			if (event.target instanceof Node && !openActions.current?.contains(event.target)) {
				setOpenProjectId(null)
			}
		}

		document.addEventListener('pointerdown', closeOnOutsidePress)
		return () => document.removeEventListener('pointerdown', closeOnOutsidePress)
	}, [openProjectId])

	function manageProject(target: ProjectAction) {
		openActions.current?.querySelector('button')?.focus()
		setOpenProjectId(null)
		setTarget(target)
	}

	useLayoutEffect(() => {
		if (target) dialog.current?.showModal()
	}, [target])

	return (
		<>
			<ul aria-label="Projects" className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(min(100%,210px),1fr))] gap-[18px] motion-safe:animate-fade-in">
				{projects.map((project) => {
					const isOpen = project.id === openProjectId
					return (
						<li key={project.id} className="project-library-card relative min-w-0" data-project-theme={project.theme ?? undefined}>
							<button
								type="button"
								aria-pressed={project.id === selectedProjectId}
								onClick={() => selectProject(project.id)}
								className="project-card-control"
							>
								<ProjectCard name={project.name} theme={project.theme} />
							</button>
							<div
								ref={isOpen ? openActions : undefined}
								onBlur={(event) => {
									if (isOpen && !event.currentTarget.contains(event.relatedTarget)) setOpenProjectId(null)
								}}
								onKeyDown={(event) => {
									if (!isOpen || event.key !== 'Escape') return
									event.stopPropagation()
									event.currentTarget.querySelector('button')?.focus()
									setOpenProjectId(null)
								}}
							>
								<button
									type="button"
									aria-label={`Actions for ${project.name}`}
									aria-expanded={isOpen}
									onClick={() => setOpenProjectId(isOpen ? null : project.id)}
									className="project-actions-trigger"
								>
									<FiMoreHorizontal aria-hidden="true" />
								</button>
								{isOpen && (
									<div className="project-actions-dropdown divide-y divide-border motion-safe:animate-slide-in-from-top">
										<button
											type="button"
											className="button-ghost min-h-[2.875rem] w-full justify-start gap-3 px-2 py-2 text-start text-sm focus-visible:-outline-offset-2"
											onClick={() => manageProject({ action: 'rename', project })}
										>
											<FiEdit2 aria-hidden="true" /> Edit project
										</button>
										<button
											type="button"
											className="button-ghost min-h-[2.875rem] w-full justify-start gap-3 px-2 py-2 text-start text-sm focus-visible:-outline-offset-2"
											onClick={() => manageProject({ action: 'archive', project })}
										>
											<FiArchive aria-hidden="true" /> Archive project
										</button>
									</div>
								)}
							</div>
						</li>
					)
				})}
			</ul>
			<ManageProjectDialog dialog={dialog} target={target} onClose={() => setTarget(null)} />
		</>
	)
}
