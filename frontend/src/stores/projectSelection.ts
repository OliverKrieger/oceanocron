import { create } from 'zustand'

type ProjectSelection = {
	selectedProjectId: string | null
	selectProject: (projectId: string | null) => void
}

export const useProjectSelection = create<ProjectSelection>((set) => ({
	selectedProjectId: null,
	selectProject: (selectedProjectId) => set({ selectedProjectId }),
}))
