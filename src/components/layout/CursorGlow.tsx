import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from 'framer-motion'
import { useMediaQuery } from '@/hooks/useMediaQuery'

/** Soft cyan spotlight that follows the mouse. Desktop (fine pointer) only. */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null)
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
  const reduced = useReducedMotion()
  const enabled = finePointer && !reduced

  useEffect(() => {
    const el = ref.current
    if (!enabled || !el) return

    gsap.set(el, { x: window.innerWidth / 2, y: window.innerHeight / 2 })
    const moveX = gsap.quickTo(el, 'x', { duration: 0.7, ease: 'power3.out' })
    const moveY = gsap.quickTo(el, 'y', { duration: 0.7, ease: 'power3.out' })

    const onMove = (event: PointerEvent) => {
      moveX(event.clientX)
      moveY(event.clientY)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      gsap.killTweensOf(el)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-0 -ml-72 -mt-72 h-144 w-144 rounded-full"
      style={{
        background:
          'radial-gradient(circle, rgba(34,211,238,0.10), rgba(47,107,255,0.05) 40%, transparent 70%)',
      }}
    />
  )
}