import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiFetch, type MutationResponse } from '../../api/client'
import { projectKey } from '../queries/useProjectQuery'
import { projectsKey, type Project } from '../queries/useProjectsQuery'

type ProjectChange =
	| { action: 'rename'; id: string; name: string }
	| { action: 'archive'; id: string }

export function useManageProjectMutation() {
	const queryClient = useQueryClient()

	return useMutation({
		meta: { successMessage: 'Project updated.' },
		mutationFn: async (change: ProjectChange): Promise<Project | null> => {
			const url = `/projects/${encodeURIComponent(change.id)}`
			const response = change.action === 'rename'
				? await apiFetch<MutationResponse<Project>>(url, {
					method: 'PATCH',
					body: { name: change.name },
				})
				: await apiFetch<MutationResponse<null>>(`${url}/archive`, { method: 'POST' })
			return response.content
		},
		onSuccess: async (updated, { id }) => {
			await queryClient.cancelQueries({ queryKey: projectsKey, exact: true })
			queryClient.setQueryData<Project[]>(projectsKey, (current) =>
				updated
					? current?.map((project) => project.id === id ? updated : project)
					: current?.filter((project) => project.id !== id),
			)
			void queryClient.invalidateQueries({ queryKey: projectsKey, exact: true })
			void queryClient.invalidateQueries({ queryKey: projectKey(id), exact: true })
		},
	})
}
