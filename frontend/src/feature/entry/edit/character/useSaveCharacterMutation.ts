import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiFetch, type MutationResponse } from '../../../../api/client'
import type { Character, CharacterDetails } from '../../../../types/character'
import { characterKey, characterPath } from '../../../../hooks/queries/useCharacterQuery'

export function useSaveCharacterMutation(entryId: string) {
    const queryClient = useQueryClient()
    const queryKey = characterKey(entryId)

    return useMutation({
        meta: { successMessage: 'Character details saved.' },
        mutationFn: async (details: CharacterDetails) => {
            const response = await apiFetch<MutationResponse<Character>>(characterPath(entryId), {
                method: 'PUT',
                body: details,
            })
            return response.content
        },
        onSuccess: async (character) => {
            await queryClient.cancelQueries({ queryKey, exact: true })
            queryClient.setQueryData(queryKey, character)
            void queryClient.invalidateQueries({ queryKey, exact: true })
        },
    })
}
