import type { ReactNode } from 'react'
import { Check } from 'lucide-react'
import { Chip } from '@/components/ui/Chip'
import { SpotlightCard } from '@/components/ui/SpotlightCard'
import { cn } from '@/lib/cn'
import type { Project } from '@/types/projects'

interface ProjectCardProps {
  project: Project
  /** stacked: visual goes below the details. split: visual sits beside them. */
  layout?: 'stacked' | 'split'
  children?: ReactNode
}

export function ProjectCard({
  project,
  layout = 'stacked',
  children,
}: ProjectCardProps) {
  const headingId = `project-${project.id}`

  const intro = (
    <div>
      <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
        <span className="rounded-md border border-signal-cyan/30 bg-signal-cyan/10 px-2 py-1 text-signal-cyan">
          PRJ-{project.index}
        </span>
        <span className="text-mute">{project.category}</span>
      </div>

      <h3
        id={headingId}
        className="mt-5 text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
      >
        {project.title}
      </h3>

      <p className="mt-4 max-w-2xl text-base leading-relaxed text-mute sm:text-lg">
        {project.summary}
      </p>

      <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Technology">
        {project.technology.map((tech) => (
          <li key={tech}>
            <Chip>{tech}</Chip>
          </li>
        ))}
      </ul>
    </div>
  )

  const facts = (
    <div className="space-y-7">
      <dl>
        {project.facts.map((fact) => (
          <div
            key={fact.label}
            className="flex items-baseline justify-between gap-6 border-t border-white/5 py-3"
          >
            <dt className="shrink-0 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
              {fact.label}
            </dt>
            <dd className="text-right text-sm font-medium text-ink sm:text-base">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>

      {project.implemented ? (
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-signal-cyan">
            {project.implementedLabel ?? 'Implemented'}
          </p>
          <ul className="mt-4 space-y-2.5">
            {project.implemented.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-lg border border-signal-blue/20 bg-navy-900/50 px-3.5 py-2.5 text-sm text-ink"
              >
                <Check
                  size={16}
                  aria-hidden="true"
                  className="shrink-0 text-signal-cyan"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  )

  return (
    <SpotlightCard className="rounded-3xl">
      <article
        aria-labelledby={headingId}
        className="p-6 sm:p-8 lg:p-10"
      >
        {layout === 'stacked' ? (
          <>
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">{intro}</div>
              <div className="lg:col-span-5">{facts}</div>
            </div>
            {children ? (
              <div className="mt-10 border-t border-white/5 pt-8">
                {children}
              </div>
            ) : null}
          </>
        ) : (
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className={cn('space-y-8', children ? 'lg:col-span-7' : 'lg:col-span-12')}>
              {intro}
              {facts}
            </div>
            {children ? <div className="lg:col-span-5">{children}</div> : null}
          </div>
        )}
      </article>
    </SpotlightCard>
  )
}