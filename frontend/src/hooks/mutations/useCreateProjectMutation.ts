import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiFetch, type MutationResponse } from '../../api/client'
import { projectsKey, type Project } from '../queries/useProjectsQuery'

export function useCreateProjectMutation() {
	const queryClient = useQueryClient()

	return useMutation({
		meta: { successMessage: 'Project created.' },
		mutationFn: async (data: Pick<Project, 'name' | 'theme'>): Promise<Project> => {
			const response = await apiFetch<MutationResponse<Project>>('/projects', {
				method: 'POST',
				body: data,
			})
			return response.content
		},
		onSuccess: async (project) => {
			await queryClient.cancelQueries({ queryKey: projectsKey, exact: true })
			queryClient.setQueryData<Project[]>(projectsKey, (current = []) =>
				current.some(({ id }) => id === project.id) ? current : [...current, project],
			)
			void queryClient.invalidateQueries({ queryKey: projectsKey, exact: true })
		},
	})
}
