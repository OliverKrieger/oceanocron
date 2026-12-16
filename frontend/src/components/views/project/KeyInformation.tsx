import type { ReactNode } from 'react'

export function KeyInformation({ rows, children }: {
    rows: { label: string; value: string | number }[]
    children?: ReactNode
}) {
    return (
        <aside aria-labelledby="entry-details-heading" className="self-start rounded-panel border border-border bg-card p-5">
            <h2 id="entry-details-heading" className="mb-2 text-base font-medium">Key information</h2>
            <dl className="divide-y divide-border text-sm">
                {rows.map(({ label, value }) => (
                    <div key={label} className="flex flex-wrap justify-between gap-x-3 py-2.5">
                        <dt className="shrink-0 text-muted-foreground">{label}</dt>
                        <dd className="min-w-0 wrap-break-word">{value}</dd>
                    </div>
                ))}
            </dl>
            {children}
        </aside>
    )
}
