import type { ReactNode } from 'react'

interface SubHeadingProps {
  children: ReactNode
}

/** Small mono heading with a fading rule, used inside a section. */
export function SubHeading({ children }: SubHeadingProps) {
  return (
    <div className="flex items-center gap-4">
      <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-signal-cyan">
        {children}
      </h3>
      <span
        aria-hidden="true"
        className="h-px flex-1 bg-linear-to-r from-signal-blue/40 to-transparent"
      />
    </div>
  )
}