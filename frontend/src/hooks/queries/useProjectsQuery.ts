import { useQuery } from '@tanstack/react-query'
import { fetchAllPages } from '../../api/client'

export type ProjectTheme = 'sci-fi' | 'fantasy'

export type Project = {
	id: string
	name: string
	theme: ProjectTheme | null
}

export const projectsKey = ['projects'] as const

export function useProjectsQuery() {
	return useQuery({
		meta: { successMessage: 'Projects loaded.' },
		queryKey: projectsKey,
		queryFn: ({ signal }) => fetchAllPages<Project>('/projects', { status: 'active' }, signal),
		retry: false,
	})
}
