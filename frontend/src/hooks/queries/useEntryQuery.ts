import { useQuery } from '@tanstack/react-query'
import { apiFetch, type QueryResponse } from '../../api/client'
import type { Entry } from '../../types/entry'

export const entryKey = (entryId: string) => ['entry', entryId] as const
export const entryPath = (entryId: string) => `/entries/${encodeURIComponent(entryId)}`

export function useEntryQuery(entryId: string) {
    return useQuery({
        meta: { successMessage: 'Entry loaded.' },
        queryKey: entryKey(entryId),
        queryFn: async ({ signal }) => {
            const response = await apiFetch<QueryResponse<Entry>>(entryPath(entryId), { signal })
            return response.content
        },
        retry: false,
    })
}
