import { useId, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

interface ProgressRingProps {
  /** 0..1 */
  fraction: number
  size?: number
  strokeWidth?: number
  children?: ReactNode
}

/** Circular gauge that draws itself when scrolled into view. */
export function ProgressRing({
  fraction,
  size = 112,
  strokeWidth = 7,
  children,
}: ProgressRingProps) {
  const reduced = useReducedMotion()
  const gradientId = `ring-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const clamped = Math.min(1, Math.max(0, fraction))
  const center = size / 2
  const radius = (size - strokeWidth) / 2

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden="true"
        className="-rotate-90"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>

        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="rgba(120, 160, 255, 0.14)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          style={{ filter: 'drop-shadow(0 0 5px rgba(34, 211, 238, 0.65))' }}
          initial={{ pathLength: reduced ? clamped : 0 }}
          whileInView={{ pathLength: clamped }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
        />
      </svg>

      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  )
}