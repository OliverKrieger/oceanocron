import type { Project } from '../../../hooks/queries/useProjectsQuery'
import { useProjectSelection } from '../../../stores/projectSelection'
import { ProjectCard } from './partials/ProjectCard'

type ProjectLibraryProps = {
	projects: Project[]
}

export function ProjectLibrary({ projects }: ProjectLibraryProps) {
	const selectedProjectId = useProjectSelection((state) => state.selectedProjectId)
	const selectProject = useProjectSelection((state) => state.selectProject)

	return (
		<ul aria-label="Projects" className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(min(100%,210px),1fr))] gap-[18px]">
			{projects.map((project) => (
				<li key={project.id}>
					<button
						type="button"
						aria-pressed={project.id === selectedProjectId}
						onClick={() => selectProject(project.id)}
						className="project-card-control"
					>
						<ProjectCard name={project.name} theme={project.theme} />
					</button>
				</li>
			))}
		</ul>
	)
}
