import { skipToken, useQuery } from '@tanstack/react-query'
import { apiFetch, type QueryResponse } from '../../api/client'
import { projectsKey, type Project } from './useProjectsQuery'

export const projectKey = (projectId: string | undefined) => [...projectsKey, projectId] as const

export function useProjectQuery(projectId: string | undefined) {
    return useQuery({
        meta: { successMessage: 'Project details loaded.' },
        queryKey: projectKey(projectId),
        queryFn: projectId ? async ({ signal }) => {
            const response = await apiFetch<QueryResponse<Project>>(`/projects/${encodeURIComponent(projectId)}`, { signal })
            return response.content
        } : skipToken,
        retry: false,
    })
}
