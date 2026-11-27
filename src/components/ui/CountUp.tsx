import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

interface CountUpProps {
  to: number
  decimals?: number
  duration?: number
  className?: string
}

/** Counts from 0 to `to` the first time it scrolls into view. */
export function CountUp({
  to,
  decimals = 0,
  duration = 1.6,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduced = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView || reduced) return
    const controls = animate(0, to, {
      duration,
      ease: 'easeOut',
      onUpdate: (latest) => setValue(latest),
    })
    return () => controls.stop()
  }, [inView, reduced, to, duration])

  const shown = reduced ? to : value

  return (
    <span ref={ref} className={className}>
      {shown.toFixed(decimals)}
    </span>
  )
}