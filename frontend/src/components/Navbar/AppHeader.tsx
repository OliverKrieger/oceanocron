import { useLayoutEffect, useState } from 'react'
import { FiMoon, FiSun } from 'react-icons/fi'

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

export function AppHeader() {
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
		<header className="sticky top-0 z-10 flex min-h-[72px] items-center justify-between gap-3 border-b border-border bg-background px-4 sm:px-[25px]">
			<div className="flex items-center gap-[13px]">
				<span aria-hidden="true" className="text-4xl leading-none text-accent">◎</span>
				<span className="text-xs font-medium tracking-[3px] uppercase">Oceanocron</span>
			</div>
			<button
				type="button"
				className="button-outline"
				aria-label={themeAction}
				title={themeAction}
				onClick={toggleTheme}
			>
				{nextTheme === 'dark' ? <FiMoon aria-hidden="true" size={18} /> : <FiSun aria-hidden="true" size={18} />}
			</button>
		</header>
	)
}
