import { useEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/cn'

gsap.registerPlugin(ScrollTrigger)

const DECOR_PATHS = [
  { d: 'M420 40 H300 L250 90 H120 L80 130 V260', end: [80, 260] },
  { d: 'M420 200 H340 L300 240 H220 L180 280 V420', end: [180, 420] },
  { d: 'M420 360 H360 L320 400 H250', end: [250, 400] },
] as const

type Decor = 'left' | 'right' | 'none'

interface SectionShellProps {
  id: string
  children: ReactNode
  decor?: Decor
  className?: string
}

/**
 * Standard wrapper for every content section: spacing, a hairline top edge,
 * and an optional circuit-trace decoration that drifts on scroll (GSAP).
 */
export function SectionShell({
  id,
  children,
  decor = 'none',
  className,
}: SectionShellProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const decorRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    const el = decorRef.current
    if (!section || !el || reduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    }, section)

    return () => ctx.revert()
  }, [reduced, decor])

  return (
    <section
      id={id}
      ref={sectionRef}
      className={cn(
        'relative isolate overflow-hidden px-5 py-24 sm:px-8 sm:py-32',
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-signal-blue/40 to-transparent" />

      {decor !== 'none' ? (
        <div
          ref={decorRef}
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute top-16 -z-10 hidden opacity-50 xl:block',
            decor === 'right' ? 'right-0' : 'left-0',
          )}
        >
          <svg
            viewBox="0 0 420 520"
            fill="none"
            className={cn('h-130 w-105', decor === 'left' && '-scale-x-100')}
          >
            {DECOR_PATHS.map((path, i) => (
              <g key={path.d}>
                <path
                  d={path.d}
                  stroke="rgba(47, 107, 255, 0.25)"
                  strokeWidth="1.2"
                />
                <path
                  d={path.d}
                  pathLength={1000}
                  stroke="#22d3ee"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  className="trace-flow"
                  style={{
                    animationDelay: `${i * -2.1}s`,
                    animationDuration: `${8 + i * 2}s`,
                  }}
                />
                <circle
                  cx={path.end[0]}
                  cy={path.end[1]}
                  r="4"
                  fill="#050b1f"
                  stroke="rgba(34, 211, 238, 0.6)"
                  strokeWidth="1.2"
                />
              </g>
            ))}
          </svg>
        </div>
      ) : null}

      <div className="relative z-10 mx-auto max-w-7xl">{children}</div>
    </section>
  )
}