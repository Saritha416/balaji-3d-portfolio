import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { certificationsContent } from '@/data/certifications'
import { SectionShell } from '@/components/layout/SectionShell'
import {
  CategoryFilter,
  type FilterId,
} from '@/components/certifications/CategoryFilter'
import { CertificationCard } from '@/components/certifications/CertificationCard'
import { CountUp } from '@/components/ui/CountUp'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Certifications() {
  const { eyebrow, title, description, footnote, categories, certifications } =
    certificationsContent
  const [active, setActive] = useState<FilterId>('all')
  const reduced = useReducedMotion() ?? false

  const categoryById = useMemo(
    () => new Map(categories.map((category) => [category.id, category])),
    [categories],
  )

  /** Numbering follows the original list so codes never change when filtering. */
  const numbered = useMemo(
    () =>
      certifications.map((certification, index) => ({
        certification,
        code: `CERT-${String(index + 1).padStart(2, '0')}`,
      })),
    [certifications],
  )

  const counts = useMemo(() => {
    const result: Record<FilterId, number> = {
      all: certifications.length,
      iot: 0,
      ai: 0,
      security: 0,
      design: 0,
    }
    certifications.forEach((certification) => {
      result[certification.category] += 1
    })
    return result
  }, [certifications])

  const issuerCount = useMemo(
    () => new Set(certifications.map((certification) => certification.issuer)).size,
    [certifications],
  )

  const visible = numbered.filter(
    ({ certification }) => active === 'all' || certification.category === active,
  )

  const summary = [
    { label: 'Certifications', value: certifications.length },
    { label: 'Issuing organizations', value: issuerCount },
    { label: 'Topic areas', value: categories.length },
  ]

  return (
    <SectionShell id="certifications" decor="right">
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        description={description}
      />

      <div className="mt-10 grid grid-cols-3 gap-3 sm:max-w-xl sm:gap-4">
        {summary.map((item, i) => (
          <Reveal key={item.label} delay={i * 0.08}>
            <GlassPanel className="h-full p-4">
              <p className="text-3xl font-bold tracking-tight sm:text-4xl">
                <span className="gradient-text">
                  <CountUp to={item.value} />
                </span>
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
                {item.label}
              </p>
            </GlassPanel>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10">
        <CategoryFilter
          categories={categories}
          counts={counts}
          value={active}
          onChange={setActive}
        />
        <p
          aria-live="polite"
          className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-mute"
        >
          Showing {visible.length} of {certifications.length}
        </p>
      </Reveal>

      <Reveal className="mt-6">
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map(({ certification, code }) => {
              const category = categoryById.get(certification.category)
              if (!category) return null

              return (
                <motion.li
                  key={certification.id}
                  layout={!reduced}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="h-full"
                >
                  <CertificationCard
                    certification={certification}
                    category={category}
                    code={code}
                  />
                </motion.li>
              )
            })}
          </AnimatePresence>
        </ul>
      </Reveal>

      <p className="mt-6 font-mono text-[11px] tracking-wide text-mute/80">
        {footnote}
      </p>
    </SectionShell>
  )
}