import { CountUp } from '@/components/ui/CountUp'
import { SegmentMeter } from '@/components/ui/SegmentMeter'
import { SpotlightCard } from '@/components/ui/SpotlightCard'
import type { EducationEntry } from '@/types/credentials'

interface AcademicTileProps {
  entry: EducationEntry
  label: string
  /** Display label such as "ACH-02". */
  code: string
}

export function AcademicTile({ entry, label, code }: AcademicTileProps) {
  const { score, institution } = entry

  return (
    <SpotlightCard className="h-full">
      <div className="flex h-full flex-col p-5 sm:p-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-signal-violet">
          {code}
        </p>

        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-signal-cyan">
          {label}
        </p>
        <p
          className="mt-2 font-mono text-4xl font-bold tabular-nums"
          aria-label={`${label}: ${score.value.toFixed(score.decimals)} ${score.unit}`}
        >
          <span className="gradient-text">
            <CountUp to={score.value} decimals={score.decimals} />
          </span>
          <span className="ml-1.5 text-sm font-normal text-mute">
            {score.unit}
          </span>
        </p>

        <div className="mt-5">
          <SegmentMeter fraction={score.value / score.max} />
        </div>

        <p className="mt-auto pt-4 text-sm text-mute">{institution}</p>
      </div>
    </SpotlightCard>
  )
}
