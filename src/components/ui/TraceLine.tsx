import { cn } from '@/lib/cn'

interface TraceLineProps {
  className?: string
}

const PATH = 'M0 12 H120 L136 4 H260 L276 12 H400'

/** Decorative PCB trace with a pulse of signal running along it. */
export function TraceLine({ className }: TraceLineProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 24"
      preserveAspectRatio="none"
      fill="none"
      className={cn('h-6 w-full', className)}
    >
      <path d={PATH} stroke="rgba(47, 107, 255, 0.3)" strokeWidth="1.2" />
      <path
        d={PATH}
        pathLength={1000}
        stroke="#22d3ee"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="trace-flow"
      />
    </svg>
  )
}