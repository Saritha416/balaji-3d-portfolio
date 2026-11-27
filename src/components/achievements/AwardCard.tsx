import { Award, CalendarDays } from 'lucide-react'
import { SpotlightCard } from '@/components/ui/SpotlightCard'
import type { AwardEntry } from '@/types/highlights'

interface AwardCardProps {
  award: AwardEntry
  /** Display label such as "ACH-01". */
  code: string
}

export function AwardCard({ award, code }: AwardCardProps) {
  return (
    <SpotlightCard className="rounded-3xl border-signal-violet/25">
      <article className="relative p-6 sm:p-8 lg:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-signal-violet/15 blur-3xl"
        />

        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
          <span className="animate-float grid h-20 w-20 shrink-0 place-items-center rounded-2xl border border-signal-violet/40 bg-navy-900/80 text-signal-violet shadow-[0_0_34px_rgba(139,92,246,0.35)]">
            <Award size={38} aria-hidden="true" />
          </span>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
              <span className="text-signal-violet">{code}</span>
              <span className="flex items-center gap-1.5 rounded-md border border-signal-cyan/30 bg-signal-cyan/10 px-2 py-1 text-signal-cyan">
                <CalendarDays size={13} aria-hidden="true" />
                {award.period}
              </span>
            </div>

            <h4 className="mt-4 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
              {award.title}
            </h4>
            <p className="mt-2 text-base leading-relaxed text-mute sm:text-lg">
              {award.detail}
            </p>
          </div>
        </div>
      </article>
    </SpotlightCard>
  )
}