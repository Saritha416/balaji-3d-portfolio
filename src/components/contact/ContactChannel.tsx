import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { SpotlightCard } from '@/components/ui/SpotlightCard'

interface ContactChannelProps {
  icon: ReactNode
  label: string
  value: string
  /** Omit for a non-clickable row (e.g. location). */
  href?: string
  external?: boolean
  /** Extra control shown at the right, e.g. a copy button. */
  action?: ReactNode
}

export function ContactChannel({
  icon,
  label,
  value,
  href,
  external = false,
  action,
}: ContactChannelProps) {
  const body = (
    <>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-signal-cyan/30 bg-navy-900/80 text-signal-cyan">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-signal-violet">
          {label}
        </span>
        <span className="mt-1 block break-words text-sm font-medium text-ink sm:text-base">
          {value}
        </span>
      </span>
    </>
  )

  return (
    <SpotlightCard className="rounded-2xl">
      <div className="flex items-center gap-3 p-4 sm:p-5">
        {href ? (
          <a
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            className="group/link flex min-w-0 flex-1 items-center gap-4"
          >
            {body}
            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="shrink-0 text-mute transition-all duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-signal-cyan"
            />
          </a>
        ) : (
          <div className="flex min-w-0 flex-1 items-center gap-4">{body}</div>
        )}
        {action}
      </div>
    </SpotlightCard>
  )
}