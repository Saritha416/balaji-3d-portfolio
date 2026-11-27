import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface BadgeProps {
  children: ReactNode
  className?: string
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'glass inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-signal-cyan sm:text-xs',
        className,
      )}
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-cyan opacity-70" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-cyan" />
      </span>
      {children}
    </span>
  )
}