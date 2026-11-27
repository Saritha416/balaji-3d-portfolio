import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface ChipProps {
  children: ReactNode
  size?: 'sm' | 'md'
  className?: string
}

/** Small pin-style label used for skills and focus areas. */
export function Chip({ children, size = 'md', className }: ChipProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-lg border border-signal-blue/25 bg-navy-900/60 font-mono text-ink/90 transition-all duration-300 hover:-translate-y-0.5 hover:border-signal-cyan/60 hover:bg-signal-blue/10 hover:text-signal-cyan hover:shadow-[0_0_18px_rgba(34,211,238,0.2)]',
        size === 'sm' ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs sm:text-sm',
        className,
      )}
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-xs bg-signal-violet" />
      {children}
    </span>
  )
}