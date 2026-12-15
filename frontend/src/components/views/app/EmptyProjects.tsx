type EmptyProjectsProps = {
	onCreate: () => void
}

export function EmptyProjects({ onCreate }: EmptyProjectsProps) {
	return (
		<section aria-labelledby="empty-projects-title" className="my-6 border border-dashed border-border px-5 py-14 text-center sm:py-20 motion-safe:animate-fade-in">
			<span aria-hidden="true" className="block text-[90px] leading-[1.2] font-extralight text-accent">◎</span>
			<h2 id="empty-projects-title" className="mb-3 text-[32px] leading-tight tracking-tight sm:text-page-title">
				Every world begins with an idea.
			</h2>
			<p className="mb-5 text-muted-foreground">
				A space for your stories, characters, worlds and everything that connects them.
			</p>
			<button type="button" className="button-fill" onClick={onCreate}>
				<span aria-hidden="true">＋ </span>Create your first project
			</button>
		</section>
	)
}
