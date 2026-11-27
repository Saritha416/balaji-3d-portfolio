import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion'
import { BookOpen, GraduationCap, School, type LucideIcon } from 'lucide-react'
import { EducationCard } from '@/components/education/EducationCard'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/cn'
import type { EducationEntry, EducationId } from '@/types/credentials'

const icons: Record<EducationId, LucideIcon> = {
  btech: GraduationCap,
  intermediate: BookOpen,
  ssc: School,
}

interface EducationTimelineProps {
  entries: readonly EducationEntry[]
}

/** Vertical timeline whose glowing line fills as the section scrolls. */
export function EducationTimeline({ entries }: EducationTimelineProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 75%', 'end 55%'],
  })
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  })

  return (
    <div ref={ref} className="relative mt-12">
      {/* Rail */}
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-5 top-8 w-px -translate-x-1/2 bg-signal-blue/20 sm:left-7"
      />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-8 left-5 top-8 w-0.5 origin-top -translate-x-1/2 rounded-full bg-linear-to-b from-signal-cyan to-signal-violet shadow-[0_0_12px_rgba(34,211,238,0.7)] sm:left-7"
        style={{ scaleY: reduced ? 1 : progress }}
      />

      <ol className="space-y-8">
        {entries.map((entry, index) => {
          const Icon = icons[entry.id]
          const code = `EDU-${String(index + 1).padStart(2, '0')}`

          return (
            <li key={entry.id} className="relative pl-14 sm:pl-20">
              <span
                aria-hidden="true"
                className={cn(
                  'absolute left-0 top-6 z-10 grid h-10 w-10 place-items-center rounded-xl border bg-navy-950 sm:h-14 sm:w-14 sm:rounded-2xl',
                  entry.ongoing
                    ? 'glow-cyan border-signal-cyan/60 text-signal-cyan'
                    : 'border-signal-blue/40 text-signal-blue',
                )}
              >
                {entry.ongoing ? (
                  <span className="absolute inset-0 animate-ping rounded-[inherit] border border-signal-cyan/40" />
                ) : null}
                <Icon size={22} />
              </span>

              <Reveal delay={index * 0.06}>
                <EducationCard entry={entry} code={code} />
              </Reveal>
            </li>
          )
        })}
      </ol>
    </div>
  )
}