import { educationContent } from '@/data/education'
import { SectionShell } from '@/components/layout/SectionShell'
import { EducationTimeline } from '@/components/education/EducationTimeline'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Education() {
  const { eyebrow, title, description, entries } = educationContent

  return (
    <SectionShell id="education" decor="left">
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        description={description}
      />
      <EducationTimeline entries={entries} />
    </SectionShell>
  )
}