import type { Project, ProjectTheme } from '../../../../hooks/queries/useProjectsQuery'

const projectThemeLabels: Record<ProjectTheme, string> = {
	'sci-fi': 'Sci-fi',
	fantasy: 'Fantasy',
}

type ProjectCardProps = Pick<Project, 'name' | 'theme'> & {
	themeLabelId?: string
}

export function ProjectCard({ name, theme, themeLabelId }: ProjectCardProps) {
	return (
		<span className="project-card" data-project-theme={theme ?? undefined}>
			<span id={themeLabelId} className="project-card-label">{theme ? projectThemeLabels[theme] : 'No theme'}</span>
			<span className="project-card-title">{name}</span>
			<span className="project-card-footer">World building</span>
		</span>
	)
}
