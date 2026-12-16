import { useQuery } from '@tanstack/react-query'
import { apiFetch, type QueryResponse } from '../../api/client'
import type { Character } from '../../types/character'

export const characterKey = (entryId: string) => ['character', entryId] as const
export const characterPath = (entryId: string) => `/characters/by-entry/${encodeURIComponent(entryId)}`

export function useCharacterQuery(entryId: string) {
    return useQuery({
        meta: { successMessage: 'Character details loaded.' },
        queryKey: characterKey(entryId),
        queryFn: async ({ signal }) => {
            const response = await apiFetch<QueryResponse<Character | null>>(characterPath(entryId), { signal })
            return response.content
        },
        retry: false,
    })
}
