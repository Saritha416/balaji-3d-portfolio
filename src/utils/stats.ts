import { aboutContent } from '@/data/portfolio'
import { certificationsContent } from '@/data/certifications'
import { educationContent } from '@/data/education'
import { projectsContent } from '@/data/projects'
import type { StatItem } from '@/types'

/**
 * About-section stats, computed from the real data files so they can never
 * drift out of sync. Any stat id not handled here keeps its original value.
 */
export function getAboutStats(): StatItem[] {
  const btech = educationContent.entries.find((entry) => entry.id === 'btech')

  const languageRow = aboutContent.profile.find(
    (row) => row.label === 'Languages',
  )
  const languageCount = languageRow
    ? languageRow.value
        .split(',')
        .map((language) => language.trim())
        .filter(Boolean).length
    : undefined

  const derived: Record<string, number | undefined> = {
    cgpa: btech?.score.value,
    certifications: certificationsContent.certifications.length,
    projects: projectsContent.projects.length,
    languages: languageCount,
  }

  return aboutContent.stats.map((stat) => ({
    ...stat,
    value: derived[stat.id] ?? stat.value,
  }))
}
