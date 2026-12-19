import { useLayoutEffect, useState, type ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { FiBookOpen, FiEdit2, FiMoon, FiSun } from 'react-icons/fi'
import { useWorkspaceModeStore } from '../../stores/workspaceModeStore'

type Theme = 'light' | 'dark'

const themeStorageKey = 'oceanocron-theme'

function getInitialTheme(): Theme {
	try {
		const savedTheme = localStorage.getItem(themeStorageKey)
		if (savedTheme === 'light' || savedTheme === 'dark') {
			return savedTheme
		}
	} catch {
		// The system preference still works when storage is unavailable.
	}

	return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function AppHeader({ projectName, children }: { projectName?: string; children?: ReactNode }) {
	const mode = useWorkspaceModeStore((state) => state.mode)
	const ModeIcon = mode === 'read' ? FiBookOpen : FiEdit2
	const modeAction = mode === 'read' ? 'Read mode. Switch to Edit mode' : 'Edit mode. Switch to Read mode'
	const toggleMode = useWorkspaceModeStore((state) => state.toggleMode)
	const [theme, setTheme] = useState(getInitialTheme)
	const nextTheme = theme === 'dark' ? 'light' : 'dark'
	const themeAction = `Switch to ${nextTheme} mode`

	useLayoutEffect(() => {
		document.documentElement.dataset.theme = theme
	}, [theme])

	function toggleTheme() {
		setTheme(nextTheme)

		try {
			localStorage.setItem(themeStorageKey, nextTheme)
		} catch {
			// The selection still applies for the current page.
		}
	}

	return (
		<header className="sticky top-0 z-10 flex min-h-[72px] flex-wrap items-center gap-x-3 gap-y-2 py-2 border-b border-border bg-background px-4 sm:px-[25px]">
			<Link
				to="/"
				aria-label="Oceanocron projects"
				className="flex min-w-0 max-w-full items-center gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:gap-[13px]"
			>
				<span aria-hidden="true" className="text-4xl leading-none text-accent">◎</span>
				<span className="min-w-0">
					<span className="block text-[10px] font-medium tracking-[2px] uppercase sm:text-xs sm:tracking-[3px]">Oceanocron</span>
					{projectName && <span className="block max-w-32 truncate sm:max-w-64 text-xs text-muted-foreground">{projectName}</span>}
				</span>
			</Link>
			<div className="ml-auto flex max-w-full flex-wrap items-center justify-end gap-2">
				{children}
				<button
					type="button"
					className="button-outline h-10 px-2.5 sm:px-[15px]"
					aria-label={modeAction}
					title={modeAction}
					onClick={toggleMode}
				>
					<ModeIcon aria-hidden="true" size={18} />
				</button>
				<button
					type="button"
					className="button-outline h-10 px-2.5 sm:px-[15px]"
					aria-label={themeAction}
					title={themeAction}
					onClick={toggleTheme}
				>
					{nextTheme === 'dark' ? <FiMoon aria-hidden="true" size={18} /> : <FiSun aria-hidden="true" size={18} />}
				</button>
			</div>
		</header>
	)
}
