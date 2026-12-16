import { Outlet, useMatch } from '@tanstack/react-router'
import { AppHeader } from '../navigation/AppHeader'
import { useProjectQuery } from '../../hooks/queries/useProjectQuery'
import { ProjectEntryActions } from '../../feature/entry/create/ProjectEntryActions'

export function WorkspaceLayout() {
    const projectId = useMatch({
        from: '/projects/$projectId',
        shouldThrow: false,
        select: (match) => match.params.projectId,
    })
    const { data: project } = useProjectQuery(projectId)

    return (
        <div data-project-theme={project?.theme ?? undefined} className="min-h-dvh bg-background text-foreground">
            <AppHeader projectName={project?.name}>
                {project && <ProjectEntryActions key={project.id} projectId={project.id} />}
            </AppHeader>
            <Outlet />
        </div>
    )
}
