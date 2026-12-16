import { useState } from 'react'
import { FiFolder, FiSidebar } from 'react-icons/fi'
import { entryPresentation } from '../../types/entry'
import { entryTypes, type EntryType } from '../../types/entryType'

const navigationButton = 'button-ghost w-full justify-start px-3 text-start text-muted-foreground aria-[current=true]:border-l-accent aria-[current=true]:bg-muted aria-[current=true]:text-accent'

const sectionHeading = 'px-3 text-xs font-medium tracking-wider text-muted-foreground uppercase sm:col-span-2 md:col-span-1'

type DashboardMenuProps = {
    active: EntryType | 'overview' | undefined
    onSelect: (type: EntryType | null) => void
}

export function DashboardMenu({ active, onSelect }: DashboardMenuProps) {
    const [open, setOpen] = useState(() => window.matchMedia('(min-width: 768px)').matches)

    return (
        <aside className={`shrink-0 border-b border-border bg-background p-3 md:border-r md:border-b-0 ${open ? 'md:w-52' : 'md:w-16'}`}>
            <button
                type="button"
                className="button-ghost px-2.5"
                aria-label={open ? 'Collapse dashboard' : 'Expand dashboard'}
                title={open ? 'Collapse dashboard' : 'Expand dashboard'}
                aria-expanded={open}
                aria-controls={open ? 'dashboard-navigation' : undefined}
                onClick={() => setOpen(!open)}
            >
                <FiSidebar size={18} aria-hidden="true" />
                <span className={open ? 'font-medium' : 'font-medium md:sr-only'}>Dashboard</span>
            </button>
            {open && (
                <nav id="dashboard-navigation" aria-label="Dashboard" className="mt-3 grid gap-1 motion-safe:animate-fade-in sm:grid-cols-2 md:grid-cols-1">
                    <h2 className={sectionHeading}>Exploration</h2>
                    <button type="button" className={navigationButton} aria-current={active === 'overview'} onClick={() => onSelect(null)}>
                        <FiFolder aria-hidden="true" /> Overview
                    </button>
                    <h2 className={`${sectionHeading} mt-3`}>Archive</h2>
                    {entryTypes.map((type) => {
                        const { plural, icon: Icon } = entryPresentation[type]
                        return (
                            <button key={type} type="button" className={navigationButton} aria-current={active === type} onClick={() => onSelect(type)}>
                                <Icon aria-hidden="true" /> {plural}
                            </button>
                        )
                    })}
                    <h2 className={`${sectionHeading} mt-3`}>Workspace</h2>
                </nav>
            )}
        </aside>
    )
}
