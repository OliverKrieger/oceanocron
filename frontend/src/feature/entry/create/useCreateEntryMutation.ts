import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiFetch, type MutationResponse } from '../../../api/client'
import type { CreatableEntryType, Entry } from '../../../types/entry'
import { entryKey } from '../../../hooks/queries/useEntryQuery'
import { projectEntriesKey } from '../../../hooks/queries/useProjectEntriesQuery'

export function useCreateEntryMutation(projectId: string) {
    const queryClient = useQueryClient()
    const queryKey = projectEntriesKey(projectId)

    return useMutation({
        meta: { successMessage: 'Entry created.' },
        mutationFn: async ({ title, type }: { title: string; type: CreatableEntryType }) => {
            const response = await apiFetch<MutationResponse<Entry>>('/entries', {
                method: 'POST',
                body: { title, project_id: projectId, type: type === 'note' ? undefined : type },
            })
            return response.content
        },
        onSuccess: async (entry) => {
            queryClient.setQueryData(entryKey(entry.id), entry)
            await queryClient.cancelQueries({ queryKey, exact: true })
            queryClient.setQueryData<Entry[]>(queryKey, (entries) =>
                entries && [entry, ...entries.filter(({ id }) => id !== entry.id)],
            )
            void queryClient.invalidateQueries({ queryKey, exact: true })
        },
    })
}
