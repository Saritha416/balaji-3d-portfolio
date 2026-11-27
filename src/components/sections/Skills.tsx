import { Code, Radio, Sparkles, Wrench, type LucideIcon } from 'lucide-react'
import { skillsContent } from '@/data/portfolio'
import type { SkillIcon } from '@/types'
import { SectionShell } from '@/components/layout/SectionShell'
import { Chip } from '@/components/ui/Chip'
import { ModuleCard } from '@/components/ui/ModuleCard'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SignalWave } from '@/components/ui/SignalWave'

const icons: Record<SkillIcon, LucideIcon> = {
  radio: Radio,
  code: Code,
  wrench: Wrench,
  sparkles: Sparkles,
}

/** Grid placement per category (6-column grid on large screens). */
const layout: Record<string, string> = {
  'core-ece': 'md:col-span-2 lg:col-span-6',
  programming: 'lg:col-span-2',
  tools: 'lg:col-span-2',
  emerging: 'md:col-span-2 lg:col-span-2',
}

export function Skills() {
  const { eyebrow, title, description, categories } = skillsContent

  return (
    <SectionShell id="skills" decor="left">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} />

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {categories.map((category, index) => {
          const Icon = icons[category.icon]

          return (
            <Reveal
              key={category.id}
              delay={index * 0.08}
              className={`h-full ${layout[category.id] ?? ''}`}
            >
              <ModuleCard
                code={`MOD-${String(index + 1).padStart(2, '0')}`}
                title={category.title}
                icon={<Icon size={22} aria-hidden="true" />}
                meta={`${category.items.length} items`}
                backdrop={
                  category.featured ? (
                    <SignalWave className="absolute inset-x-0 bottom-0 h-20 opacity-40" />
                  ) : undefined
                }
              >
                {category.featured ? (
                  <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {category.items.map((item, i) => (
                      <li
                        key={item}
                        className="rounded-xl border border-signal-blue/20 bg-navy-900/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-signal-cyan/50 hover:shadow-[0_0_22px_rgba(34,211,238,0.15)]"
                      >
                        <span className="font-mono text-[10px] tracking-[0.2em] text-signal-violet">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <p className="mt-2 text-base font-medium text-ink">
                          {item}
                        </p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="flex flex-wrap gap-2.5">
                    {category.items.map((item) => (
                      <li key={item}>
                        <Chip>{item}</Chip>
                      </li>
                    ))}
                  </ul>
                )}
              </ModuleCard>
            </Reveal>
          )
        })}
      </div>
    </SectionShell>
  )
}