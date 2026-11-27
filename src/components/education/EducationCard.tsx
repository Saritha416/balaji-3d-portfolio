import { MapPin } from 'lucide-react'
import { CountUp } from '@/components/ui/CountUp'
import { ProgressRing } from '@/components/ui/ProgressRing'
import { SpotlightCard } from '@/components/ui/SpotlightCard'
import { cn } from '@/lib/cn'
import type { EducationEntry } from '@/types/credentials'

interface EducationCardProps {
  entry: EducationEntry
  /** Display label such as "EDU-01". */
  code: string
}

export function EducationCard({ entry, code }: EducationCardProps) {
  const { qualification, institution, location, period, score, ongoing } = entry

  return (
    <SpotlightCard
      className={cn('rounded-2xl', ongoing && 'border-signal-cyan/30')}
    >
      <article className="flex flex-col gap-6 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-7">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em]">
            <span className="text-signal-violet">{code}</span>
            <span className="text-mute">{period}</span>
            {ongoing ? (
              <span className="flex items-center gap-1.5 rounded-md border border-signal-cyan/30 bg-signal-cyan/10 px-2 py-0.5 text-signal-cyan">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal-cyan" />
                In progress
              </span>
            ) : null}
          </div>

          <h3 className="mt-4 text-xl font-bold leading-snug tracking-tight sm:text-2xl">
            {qualification}
          </h3>
          <p className="mt-2 text-base font-medium text-ink/90 sm:text-lg">
            {institution}
          </p>
          <p className="mt-1.5 flex items-center gap-2 text-sm text-mute">
            <MapPin
              size={14}
              aria-hidden="true"
              className="shrink-0 text-signal-cyan"
            />
            {location}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-4 sm:flex-col sm:gap-2.5">
          <ProgressRing fraction={score.value / score.max}>
            <p
              className="text-center font-mono tabular-nums"
              aria-label={`${score.label}: ${score.value.toFixed(score.decimals)} ${score.unit}`}
            >
              <span className="gradient-text text-2xl font-bold">
                <CountUp to={score.value} decimals={score.decimals} />
              </span>
              <span className="ml-0.5 text-[11px] text-mute">{score.unit}</span>
            </p>
          </ProgressRing>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
            {score.label}
          </p>
        </div>
      </article>
    </SpotlightCard>
  )
}