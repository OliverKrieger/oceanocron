import { useMutation, useQueryClient } from '@tanstack/react-query'
import { projectsKey, type Project } from '../queries/useProjectsQuery'

export function useCreateProjectMutation() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: async (data: Pick<Project, 'name' | 'theme'>): Promise<Project> => {
			const response = await fetch('/api/projects', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(data),
			})

			if (!response.ok) {
				throw new Error('Could not create the project.')
			}

			return response.json()
		},
		onSuccess: async (project) => {
			await queryClient.cancelQueries({ queryKey: projectsKey })
			queryClient.setQueryData<Project[]>(projectsKey, (current = []) =>
				current.some(({ id }) => id === project.id) ? current : [...current, project],
			)
			void queryClient.invalidateQueries({ queryKey: projectsKey })
		},
	})
}
