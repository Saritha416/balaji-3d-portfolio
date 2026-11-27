import { motion, useReducedMotion } from 'framer-motion'

interface SegmentMeterProps {
  /** 0..1 */
  fraction: number
  segments?: number
}

/** LED-style level meter. Decorative: the value is always shown as text too. */
export function SegmentMeter({ fraction, segments = 40 }: SegmentMeterProps) {
  const reduced = useReducedMotion()
  const clamped = Math.min(1, Math.max(0, fraction))
  const lit = Math.round(clamped * segments)

  return (
    <div aria-hidden="true" className="flex h-7 items-end gap-0.5">
      {Array.from({ length: segments }, (_, i) => {
        const on = i < lit
        const mix = Math.round((i / (segments - 1)) * 100)

        return (
          <motion.span
            key={i}
            className="flex-1 rounded-xs"
            style={{
              height: `${50 + (i / (segments - 1)) * 50}%`,
              background: on
                ? `color-mix(in srgb, #22d3ee, #8b5cf6 ${mix}%)`
                : 'rgba(120, 160, 255, 0.14)',
              boxShadow: on ? '0 0 8px rgba(34, 211, 238, 0.35)' : undefined,
            }}
            initial={on && !reduced ? { opacity: 0.1 } : false}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.3, delay: i * 0.018 }}
          />
        )
      })}
    </div>
  )
}