import { useId, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { cn } from '@/lib/cn'

const SLEEPER_COUNT = 19

interface LampProps {
  cx: number
  cy: number
  closed: boolean
  reduced: boolean
  delay: number
}

function Lamp({ cx, cy, closed, reduced, delay }: LampProps) {
  const blinking = closed && !reduced

  return (
    <motion.circle
      cx={cx}
      cy={cy}
      r={7}
      fill={closed ? '#f43f5e' : '#22d3ee'}
      style={{
        filter: `drop-shadow(0 0 6px ${closed ? '#f43f5e' : '#22d3ee'})`,
      }}
      initial={false}
      animate={{ opacity: blinking ? [1, 0.15, 1] : closed ? 1 : 0.35 }}
      transition={
        blinking
          ? { duration: 1, repeat: Infinity, delay, ease: 'easeInOut' }
          : { duration: 0.3 }
      }
    />
  )
}

/**
 * Generic concept illustration of an automatic railway gate.
 * It does NOT represent the project's circuit, firmware or design.
 */
export function RailwayGateVisual() {
  const reduced = useReducedMotion() ?? false
  const [closed, setClosed] = useState(true)
  const patternId = `arm-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

  return (
    <GlassPanel className="p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-md bg-signal-violet/20 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-signal-violet">
          Concept illustration
        </span>
        <span
          className={cn(
            'flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em]',
            closed ? 'text-rose-400' : 'text-signal-cyan',
          )}
        >
          <span
            className={cn(
              'h-2 w-2 rounded-full',
              closed ? 'bg-rose-400' : 'bg-signal-cyan',
            )}
          />
          Gate {closed ? 'closed' : 'open'}
        </span>
      </div>

      <svg
        viewBox="0 0 400 240"
        role="img"
        aria-label={`Illustration of a railway gate, currently ${closed ? 'closed' : 'open'}`}
        className="mt-4 h-auto w-full"
      >
        <defs>
          <pattern
            id={patternId}
            width="28"
            height="10"
            patternUnits="userSpaceOnUse"
          >
            <rect width="14" height="10" fill="#f43f5e" />
            <rect x="14" width="14" height="10" fill="#e6edff" />
          </pattern>
        </defs>

        {/* Ground, rail and sleepers */}
        <rect
          x={0}
          y={190}
          width={400}
          height={50}
          fill="rgba(47, 107, 255, 0.06)"
        />
        <line
          x1={0}
          x2={400}
          y1={190}
          y2={190}
          stroke="rgba(47, 107, 255, 0.5)"
          strokeWidth={1.4}
        />
        {Array.from({ length: SLEEPER_COUNT }, (_, i) => (
          <rect
            key={i}
            x={i * 22 + 4}
            y={197}
            width={9}
            height={10}
            fill="rgba(47, 107, 255, 0.28)"
          />
        ))}
        <rect x={0} y={192} width={400} height={5} fill="#9fb4e8" />

        {/* Post */}
        <rect
          x={64}
          y={104}
          width={12}
          height={86}
          rx={2}
          fill="#0f1b45"
          stroke="#2f6bff"
          strokeOpacity={0.6}
        />
        <rect
          x={50}
          y={80}
          width={40}
          height={18}
          rx={4}
          fill="#0a1330"
          stroke="#2f6bff"
          strokeOpacity={0.6}
        />
        <Lamp cx={59} cy={89} closed={closed} reduced={reduced} delay={0} />
        <Lamp cx={81} cy={89} closed={closed} reduced={reduced} delay={0.5} />

        {/* Barrier arm: static group sets the pivot, motion.g rotates around it */}
        <g transform="translate(70 140)">
          <motion.g
            style={{ originX: 0, originY: 0.5 }}
            initial={false}
            animate={{ rotate: closed ? 0 : -72 }}
            transition={
              reduced
                ? { duration: 0 }
                : { type: 'spring', stiffness: 60, damping: 14 }
            }
          >
            <rect
              x={0}
              y={-5}
              width={250}
              height={10}
              rx={3}
              fill={`url(#${patternId})`}
              stroke="rgba(255,255,255,0.35)"
            />
          </motion.g>
        </g>
        <circle cx={70} cy={140} r={5} fill="#0a1330" stroke="#22d3ee" />
      </svg>

      <button
        type="button"
        aria-pressed={closed}
        onClick={() => setClosed((value) => !value)}
        className="glass mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-ink transition-colors duration-300 hover:border-signal-cyan/50 hover:text-signal-cyan"
      >
        {closed ? (
          <ChevronUp size={16} aria-hidden="true" />
        ) : (
          <ChevronDown size={16} aria-hidden="true" />
        )}
        {closed ? 'Open gate' : 'Close gate'}
      </button>

      <p className="mt-4 text-xs leading-relaxed text-mute">
        Concept illustration only. It shows the general idea of a railway gate
        and is not the project&rsquo;s actual design, circuit or firmware.
      </p>
    </GlassPanel>
  )
}