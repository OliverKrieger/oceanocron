import { create } from 'zustand'

type WorkspaceModeStore = {
    mode: 'read' | 'edit'
    toggleMode: () => void
}

export const useWorkspaceModeStore = create<WorkspaceModeStore>((set) => ({
    mode: 'read',
    toggleMode: () => set(({ mode }) => ({ mode: mode === 'read' ? 'edit' : 'read' })),
}))
