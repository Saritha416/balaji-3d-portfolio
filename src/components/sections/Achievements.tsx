import { achievementsContent } from '@/data/highlights'
import { educationContent } from '@/data/education'
import { SectionShell } from '@/components/layout/SectionShell'
import { AcademicTile } from '@/components/achievements/AcademicTile'
import { AwardCard } from '@/components/achievements/AwardCard'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SubHeading } from '@/components/ui/SubHeading'

const pad = (n: number) => String(n).padStart(2, '0')

export function Achievements() {
  const {
    eyebrow,
    title,
    description,
    awardsHeading,
    awards,
    academicHeading,
    academic,
  } = achievementsContent

  return (
    <SectionShell id="achievements" decor="right">
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        description={description}
      />

      <div className="mt-12 space-y-12">
        <div>
          <Reveal>
            <SubHeading>{awardsHeading}</SubHeading>
          </Reveal>
          <div className="mt-6 space-y-5">
            {awards.map((award, i) => (
              <Reveal key={award.id} delay={i * 0.08}>
                <AwardCard award={award} code={`ACH-${pad(i + 1)}`} />
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <Reveal>
            <SubHeading>{academicHeading}</SubHeading>
          </Reveal>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {academic.map((item, i) => {
              const entry = educationContent.entries.find(
                (candidate) => candidate.id === item.id,
              )
              if (!entry) return null

              return (
                <li key={item.id}>
                  <Reveal delay={i * 0.08} className="h-full">
                    <AcademicTile
                      entry={entry}
                      label={item.label}
                      code={`ACH-${pad(awards.length + i + 1)}`}
                    />
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </SectionShell>
  )
}