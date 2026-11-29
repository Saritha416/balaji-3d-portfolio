import { lazy, Suspense, useRef } from 'react'
import {
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from 'framer-motion'
import { ArrowRight, ChevronDown, Mail } from 'lucide-react'

import { heroContent, siteConfig } from '@/data/portfolio'
import { usePointerTracking } from '@/hooks/usePointer'

import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { HudChip } from '@/components/ui/HudChip'
import { SignalWave } from '@/components/ui/SignalWave'

const HeroScene = lazy(() => import('@/components/canvas/HeroScene'))

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
}

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
    },
  },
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
      className="relative isolate min-h-svh overflow-hidden bg-void"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(34,211,238,0.09),transparent_45%),radial-gradient(ellipse_at_85%_75%,rgba(139,92,246,0.10),transparent_40%)]" />

      {/* 3D scene */}
      <div
        role="img"
        aria-label={`Portrait of ${siteConfig.fullName} on a glowing circuit-board platform`}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[480px] sm:h-[560px] lg:inset-y-0 lg:left-[35%] lg:right-0 lg:h-full"
      >
        <Suspense fallback={null}>
          <HeroScene active={inView} animated={!reduced} />
        </Suspense>
      </div>

      {/* Text legibility gradient */}
      <div className="pointer-events-none absolute inset-0 z-[15] hidden bg-gradient-to-r from-void via-void/90 to-transparent lg:block" />

      {/* Main content */}
      <div className="relative z-30 mx-auto flex min-h-svh w-full max-w-7xl items-center px-5 pb-20 pt-28 sm:px-8 lg:py-24">
        <motion.div
          variants={container}
          initial={reduced ? 'show' : 'hidden'}
          animate="show"
          className="relative z-30 w-full max-w-xl lg:max-w-[560px]"
        >
          <motion.div variants={item}>
            <Badge>{badge}</Badge>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={item}
            className="mt-6 text-[clamp(2.5rem,6vw,5.5rem)] font-bold leading-[0.95] tracking-tight"
          >
            <span className="block text-ink">{firstName}</span>
            <span className="gradient-text block">{lastName}</span>
          </motion.h1>

          {/* Role */}
          <motion.p
            variants={item}
            className="mt-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-mute sm:text-xs"
          >
            <span className="h-px w-8 bg-signal-cyan/70" />
            {role}
          </motion.p>

          {/* Tagline */}
          <motion.p
            variants={item}
            className="mt-6 font-mono text-sm tracking-wide text-signal-cyan sm:text-base"
          >
            {tagline}
            <span className="ml-1 inline-block h-4 w-0.5 animate-blink bg-signal-cyan align-middle" />
          </motion.p>

          {/* Introduction */}
          <motion.p
            variants={item}
            className="mt-5 max-w-lg text-base leading-relaxed text-mute sm:text-lg"
          >
            {intro}
          </motion.p>

          {/* Action buttons */}
          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap gap-4"
          >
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

          {/* Technical keywords */}
          <motion.ul
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.22em] text-mute/80"
          >
            {keywords.map((keyword, i) => (
              <li key={keyword} className="flex items-center gap-4">
                {i > 0 && (
                  <span className="h-1 w-1 rounded-full bg-signal-violet" />
                )}
                {keyword}
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>

      {/* Decorative HUD */}
      <HudChip className="absolute right-10 top-28 z-40 hidden xl:flex" />

      {/* Bottom signal animation */}
      <SignalWave className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 sm:h-32" />

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 z-40 hidden -translate-x-1/2 flex-col items-center gap-1 font-mono text-[10px] uppercase tracking-[0.3em] text-mute transition-colors hover:text-signal-cyan lg:flex"
      >
        Scroll
        <ChevronDown
          size={16}
          className="animate-bounce"
          aria-hidden="true"
        />
      </a>
    </section>
  )
}