import type { ReactNode } from 'react'
import { SpotlightCard } from '@/components/ui/SpotlightCard'
import { TraceLine } from '@/components/ui/TraceLine'
import { cn } from '@/lib/cn'

interface ModuleCardProps {
  /** Short label shown above the title, e.g. "MOD-01". */
  code: string
  title: string
  icon: ReactNode
  meta?: string
  /** Decorative layer rendered behind the content. */
  backdrop?: ReactNode
  children: ReactNode
  className?: string
}

/** Reusable "hardware module" card: icon, code label, trace line, content. */
export function ModuleCard({
  code,
  title,
  icon,
  meta,
  backdrop,
  children,
  className,
}: ModuleCardProps) {
  return (
    <SpotlightCard className={cn('h-full', className)}>
      {backdrop}
      <div className="relative p-6 sm:p-7">
        <header className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span className="glow-cyan grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-signal-cyan/30 bg-navy-900/80 text-signal-cyan">
              {icon}
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-signal-violet">
                {code}
              </p>
              <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
                {title}
              </h3>
            </div>
          </div>
          {meta ? (
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
              {meta}
            </span>
          ) : null}
        </header>

        <TraceLine className="mt-5" />

        <div className="mt-5">{children}</div>
      </div>
    </SpotlightCard>
  )
}