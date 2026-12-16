import { useQuery } from '@tanstack/react-query'
import { fetchAllPages } from '../../api/client'
import type { Entry } from '../../types/entry'

export const projectEntriesKey = (projectId: string) => ['entries', projectId] as const

export function useProjectEntriesQuery(projectId: string) {
    return useQuery({
        meta: { successMessage: 'Project entries loaded.' },
        queryKey: projectEntriesKey(projectId),
        queryFn: ({ signal }) => fetchAllPages<Entry>('/entries', { project_id: projectId }, signal),
        retry: false,
    })
}
