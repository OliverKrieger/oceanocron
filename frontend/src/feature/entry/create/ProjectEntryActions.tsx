import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import type { CreatableEntryType } from '../../../types/entry'
import { CreateEntryDialog } from './CreateEntryDialog'
import { CreateEntryMenu } from './CreateEntryMenu'

export function ProjectEntryActions({ projectId }: { projectId: string }) {
    const [creating, setCreating] = useState<CreatableEntryType | null>(null)
    const navigate = useNavigate()

    return (
        <>
            <CreateEntryMenu onCreate={setCreating} />
            {creating && (
                <CreateEntryDialog
                    projectId={projectId}
                    type={creating}
                    onClose={() => setCreating(null)}
                    onCreated={(entry) => {
                        setCreating(null)
                        void navigate({
                            to: '/projects/$projectId',
                            params: { projectId },
                            search: { entry: entry.id },
                        })
                    }}
                />
            )}
        </>
    )
}
