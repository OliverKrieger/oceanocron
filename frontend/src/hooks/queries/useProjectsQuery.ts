import { useQuery } from '@tanstack/react-query'

export type ProjectTheme = 'sci-fi' | 'fantasy'

export type Project = {
	id: string
	name: string
	theme: ProjectTheme | null
}

type ProjectPage = {
	items: Project[]
	total_pages: number
}

export const projectsKey = ['projects'] as const

export function useProjectsQuery() {
	return useQuery({
		queryKey: projectsKey,
		queryFn: async ({ signal }): Promise<Project[]> => {
			const projects: Project[] = []
			let page = 1
			let totalPages: number

			do {
				const response = await fetch(`/api/projects?page=${page}&page_size=200&status=active`, { signal })
				if (!response.ok) {
					throw new Error('Could not load projects.')
				}

				const result: ProjectPage = await response.json()
				projects.push(...result.items)
				totalPages = result.total_pages
				page += 1
			} while (page <= totalPages)

			return projects
		},
		retry: false,
	})
}
