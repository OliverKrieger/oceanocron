import type { Project } from '../../../hooks/queries/useProjectsQuery'
import { useProjectSelection } from '../../../stores/projectSelection'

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
						className="h-full w-full cursor-pointer overflow-hidden rounded-panel border border-border bg-card text-left hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:border-accent aria-pressed:bg-muted"
					>
						<img
							src={`${import.meta.env.BASE_URL}static/project-cover.jpg`}
							alt=""
							width="764"
							height="254"
							loading="lazy"
							className="h-[145px] w-full object-cover"
						/>
						<span className="block p-[18px] text-card-title leading-tight font-medium wrap-anywhere">{project.name}</span>
					</button>
				</li>
			))}
		</ul>
	)
}
