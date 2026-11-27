import { lazy, Suspense, useRef } from 'react'
import {
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from 'framer-motion'
import { ArrowRight, ChevronDown, Mail } from 'lucide-react'
import { heroContent } from '@/data/portfolio'
import { usePointerTracking } from '@/hooks/usePointer'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { HudChip } from '@/components/ui/HudChip'
import { SignalWave } from '@/components/ui/SignalWave'

// Code-split so Three.js loads after the page shell renders.
const HeroScene = lazy(() => import('@/components/canvas/HeroScene'))

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { amount: 'some' })
  const reduced = useReducedMotion() ?? false

  usePointerTracking(!reduced)

  const {
    badge,
    firstName,
    lastName,
    role,
    tagline,
    intro,
    keywords,
    primaryCta,
    secondaryCta,
  } = heroContent

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative isolate flex flex-col overflow-hidden lg:min-h-svh lg:justify-center"
    >
      {/* Text legibility gradient (desktop, where text overlays the 3D scene) */}
      <div className="pointer-events-none absolute inset-0 z-1 hidden bg-linear-to-r from-void/75 via-void/25 to-transparent lg:block" />

      {/* Text content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-28 sm:px-8 lg:py-24">
        <motion.div
          variants={container}
          initial={reduced ? 'show' : 'hidden'}
          animate="show"
          className="max-w-xl lg:max-w-2xl"
        >
          <motion.div variants={item}>
            <Badge>{badge}</Badge>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[0.95] tracking-tight"
          >
            <span className="block text-ink">{firstName}</span>
            <span className="gradient-text block">{lastName}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-mute sm:text-xs"
          >
            <span className="h-px w-8 bg-signal-cyan/70" />
            {role}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-6 font-mono text-sm tracking-wide text-signal-cyan sm:text-base"
          >
            {tagline}
            <span className="ml-1 inline-block h-4 w-0.5 animate-blink bg-signal-cyan align-middle" />
          </motion.p>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-base leading-relaxed text-mute sm:text-lg"
          >
            {intro}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-4">
            <Button
              href={primaryCta.href}
              icon={<ArrowRight size={18} aria-hidden="true" />}
            >
              {primaryCta.label}
            </Button>
            <Button
              href={secondaryCta.href}
              variant="ghost"
              icon={<Mail size={18} aria-hidden="true" />}
            >
              {secondaryCta.label}
            </Button>
          </motion.div>

          <motion.ul
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.22em] text-mute/80"
          >
            {keywords.map((keyword, i) => (
              <li key={keyword} className="flex items-center gap-4">
                {i > 0 ? (
                  <span className="h-1 w-1 rounded-full bg-signal-violet" />
                ) : null}
                {keyword}
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
      {/* Balaji's Profile Photo */}
<motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 1, delay: 0.5 }}
  className="relative z-10 mx-auto mt-10 h-80 w-64 overflow-hidden rounded-3xl border border-signal-cyan/40 shadow-[0_0_40px_rgba(34,211,238,0.2)] lg:absolute lg:right-[8%] lg:top-1/2 lg:mt-0 lg:-translate-y-1/2"
>
  <img
    src="/images/balaji.png"
    alt="Balaji - Electronics and Communication Engineering Student"
    className="h-full w-full object-cover object-top"
  />
</motion.div>
      {/* 3D scene: a block under the text on mobile/tablet, full-bleed on desktop */}
      <div
        aria-hidden="true"
        className="relative z-0 -mt-4 h-105 w-full sm:h-130 lg:absolute lg:inset-0 lg:mt-0 lg:h-auto"
      >
        <Suspense fallback={null}>
          <HeroScene active={inView} animated={!reduced} />
        </Suspense>
      </div>

      {/* Decorative extras */}
      <SignalWave className="absolute inset-x-0 bottom-0 z-2 h-24 sm:h-32" />

      <HudChip className="absolute right-10 bottom-28 z-10 hidden xl:flex" />

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 font-mono text-[10px] uppercase tracking-[0.3em] text-mute transition-colors hover:text-signal-cyan lg:flex"
      >
        Scroll
        <ChevronDown size={16} className="animate-bounce" aria-hidden="true" />
      </a>
    </section>
  )
}