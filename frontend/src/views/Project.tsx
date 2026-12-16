import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { DashboardMenu } from '../components/navigation/DashboardMenu'
import { KeyInformation } from '../components/views/project/KeyInformation'
import { ProjectEntry } from '../components/views/project/ProjectEntry'
import { useProjectEntriesQuery } from '../hooks/queries/useProjectEntriesQuery'
import { useProjectQuery } from '../hooks/queries/useProjectQuery'
import type { Project as ProjectData } from '../hooks/queries/useProjectsQuery'
import { entryPresentation } from '../types/entry'
import type { EntryType } from '../types/entryType'

const themeLabels = { 'sci-fi': 'Sci-fi', fantasy: 'Fantasy' }

function ProjectOverview({ project, filter, onOpenEntry }: {
    project: ProjectData
    filter: EntryType | null
    onOpenEntry: (entryId: string) => void
}) {
    const entries = useProjectEntriesQuery(project.id)
    const visibleEntries = entries.data?.filter((entry) => !filter || entry.type === filter)
    const theme = project.theme ? themeLabels[project.theme] : 'No theme'

    return (
        <>
            <div
                className="mb-7 flex min-h-52 items-end rounded-panel border border-border bg-cover bg-center p-5 text-[#e7eff5] sm:min-h-72 sm:p-9"
                style={{ backgroundImage: 'linear-gradient(90deg, #08121be8, #08121b24), linear-gradient(0deg, #08121bd9, transparent), url(/static/project-cover.jpg)' }}
            >
                <div className="min-w-0">
                    <p className="mb-2 text-xs tracking-widest text-[#a9dced] uppercase">Project archive</p>
                    <h1 className="text-[32px] leading-tight wrap-break-word sm:text-page-title">{project.name}</h1>
                </div>
            </div>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(13rem,24%)] xl:gap-8">
                <section aria-labelledby="dashboard-content-heading" className="min-w-0">
                    <h2 id="dashboard-content-heading" className="mb-3 text-card-title font-medium">
                        {filter ? entryPresentation[filter].plural : 'Entries'}
                    </h2>
                    {entries.isError && <button type="button" className="button-outline" onClick={() => void entries.refetch()}>Retry loading entries</button>}
                    {entries.isPending && <p role="status" className="text-muted-foreground">Loading entries…</p>}
                    {visibleEntries?.length === 0 && (
                        <p className="rounded-panel border border-dashed border-border px-5 py-8 text-muted-foreground">
                            {filter ? 'No entries of this type yet.' : 'No entries yet.'}
                        </p>
                    )}
                    {visibleEntries && visibleEntries.length > 0 && (
                        <ul className="divide-y divide-border rounded-panel border border-border">
                            {visibleEntries.map((entry) => {
                                const { label, icon: Icon } = entryPresentation[entry.type]
                                return (
                                    <li key={entry.id}>
                                        <button type="button" className="button-ghost w-full justify-start gap-3 p-3 text-start focus-visible:-outline-offset-2" onClick={() => onOpenEntry(entry.id)}>
                                            <Icon size={20} aria-hidden="true" className="shrink-0 text-accent" />
                                            <span className="min-w-0">
                                                <span className="block font-medium wrap-break-word">{entry.title}</span>
                                                <span className="block text-sm text-muted-foreground">{label}</span>
                                            </span>
                                        </button>
                                    </li>
                                )
                            })}
                        </ul>
                    )}
                </section>
                <KeyInformation rows={[
                    { label: 'Theme', value: theme },
                    { label: 'Entries', value: entries.data?.length ?? '—' },
                ]} />
            </div>
        </>
    )
}

export default function Project({ projectId, entryId }: { projectId: string; entryId?: string }) {
    const project = useProjectQuery(projectId)
    const [filter, setFilter] = useState<EntryType | null>(null)
    const navigate = useNavigate()

    function openEntry(entry?: string) {
        void navigate({
            to: '/projects/$projectId',
            params: { projectId },
            search: { entry },
        })
    }

    if (!project.data) {
        return (
            <main className="mx-auto max-w-[1100px] px-4 py-6 sm:px-6">
                {project.isError
                    ? <button type="button" className="button-outline" onClick={() => void project.refetch()}>Retry loading project</button>
                    : <p role="status" className="text-muted-foreground">Loading project…</p>}
            </main>
        )
    }

    return (
        <div className="md:flex md:min-h-[calc(100dvh-72px)]">
            <DashboardMenu
                active={entryId ? undefined : filter ?? 'overview'}
                onSelect={(type) => {
                    setFilter(type)
                    if (entryId) openEntry()
                }}
            />
            <main className="mx-auto w-full min-w-0 max-w-[1600px] px-4 py-6 sm:px-6 xl:px-12 xl:py-9">
                {entryId
                    ? <ProjectEntry key={entryId} projectId={projectId} entryId={entryId} onBack={() => openEntry()} />
                    : <ProjectOverview project={project.data} filter={filter} onOpenEntry={openEntry} />}
            </main>
        </div>
    )
}
