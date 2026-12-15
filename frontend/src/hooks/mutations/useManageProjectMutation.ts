import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useProjectSelection } from '../../stores/projectSelection'
import { projectsKey, type Project } from '../queries/useProjectsQuery'

type ProjectChange =
	| { action: 'rename'; id: string; name: string }
	| { action: 'archive'; id: string }

export function useManageProjectMutation() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: async (change: ProjectChange): Promise<Project | null> => {
			const url = `/api/projects/${change.id}`
			const response = change.action === 'rename'
				? await fetch(url, {
					method: 'PATCH',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ name: change.name }),
				})
				: await fetch(`${url}/archive`, { method: 'POST' })

			if (!response.ok) {
				throw new Error(`Could not ${change.action} the project.`)
			}

			return change.action === 'rename' ? response.json() : null
		},
		onSuccess: async (updated, { id }) => {
			await queryClient.cancelQueries({ queryKey: projectsKey })
			if (!updated && useProjectSelection.getState().selectedProjectId === id) {
				useProjectSelection.getState().selectProject(null)
			}
			queryClient.setQueryData<Project[]>(projectsKey, (current) =>
				updated
					? current?.map((project) => project.id === id ? updated : project)
					: current?.filter((project) => project.id !== id),
			)
			void queryClient.invalidateQueries({ queryKey: projectsKey })
		},
	})
}
