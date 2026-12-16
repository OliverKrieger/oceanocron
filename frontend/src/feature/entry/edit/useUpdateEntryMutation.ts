import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiFetch, type MutationResponse } from '../../../api/client'
import type { Entry } from '../../../types/entry'
import { entryKey, entryPath } from '../../../hooks/queries/useEntryQuery'
import { projectEntriesKey } from '../../../hooks/queries/useProjectEntriesQuery'

export function useUpdateEntryMutation(entry: Entry) {
    const queryClient = useQueryClient()
    const queryKey = entryKey(entry.id)

    return useMutation({
        meta: { successMessage: 'Entry saved.' },
        mutationFn: async (content: string | null) => {
            const response = await apiFetch<MutationResponse<Entry>>(entryPath(entry.id), {
                method: 'PATCH',
                body: { content },
            })
            return response.content
        },
        onSuccess: async (updated) => {
            await queryClient.cancelQueries({ queryKey, exact: true })
            queryClient.setQueryData(queryKey, updated)
            if (updated.project_id) {
                void queryClient.invalidateQueries({ queryKey: projectEntriesKey(updated.project_id), exact: true })
            }
        },
    })
}
