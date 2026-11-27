import type { ReactNode } from 'react'
import { Award, Building2, Users } from 'lucide-react'
import { SignalWave } from '@/components/ui/SignalWave'
import { SpotlightCard } from '@/components/ui/SpotlightCard'
import type { EventEntry } from '@/types/highlights'

interface InfoTileProps {
  icon: ReactNode
  label: string
  value: string
}

function InfoTile({ icon, label, value }: InfoTileProps) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-white/5 bg-void/40 p-4">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-signal-cyan/30 bg-navy-900/80 text-signal-cyan">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
          {label}
        </p>
        <p className="mt-1 text-base font-semibold">{value}</p>
      </div>
    </div>
  )
}

interface EventPassProps {
  event: EventEntry
  /** Display label such as "EVT-01". */
  code: string
}

/** Ticket-style card: event details on the left, recognition stub on the right. */
export function EventPass({ event, code }: EventPassProps) {
  const { name, host, team, recognition, issuer } = event

  return (
    <SpotlightCard className="rounded-3xl">
      <article className="grid md:grid-cols-12">
        <div className="relative overflow-hidden p-6 sm:p-8 lg:p-10 md:col-span-8">
          <SignalWave className="absolute inset-x-0 bottom-0 h-16 opacity-30" />

          <div className="relative">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
              <span className="rounded-md border border-signal-cyan/30 bg-signal-cyan/10 px-2 py-1 text-signal-cyan">
                {code}
              </span>
              <span className="text-mute">Event participation</span>
            </div>

            <h3 className="mt-6 text-4xl font-bold leading-none tracking-tight sm:text-5xl lg:text-6xl">
              <span className="gradient-text">{name}</span>
            </h3>

            <div className="mt-8 grid gap-4 pb-10 sm:grid-cols-2">
              <InfoTile
                icon={<Building2 size={19} aria-hidden="true" />}
                label="Organised by"
                value={host}
              />
              <InfoTile
                icon={<Users size={19} aria-hidden="true" />}
                label="Team"
                value={team}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-4 border-t border-dashed border-signal-blue/30 bg-signal-violet/5 p-6 sm:p-8 md:col-span-4 md:border-l md:border-t-0">
          <span className="grid h-12 w-12 place-items-center rounded-xl border border-signal-violet/40 bg-navy-900/80 text-signal-violet shadow-[0_0_24px_rgba(139,92,246,0.3)]">
            <Award size={24} aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-signal-violet">
              Recognition
            </p>
            <p className="mt-1.5 text-xl font-bold leading-snug">
              {recognition}
            </p>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-mute">
            Issued by <span className="text-signal-cyan">{issuer}</span>
          </p>
        </div>
      </article>
    </SpotlightCard>
  )
}