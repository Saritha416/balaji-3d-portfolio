import type { EducationId } from '@/types/credentials'

/* ---------------------------- Career pathway ---------------------------- */

export interface CareerPathwayContent {
  eyebrow: string
  title: string
  description: string
  provider: string
  pathwayTitle: string
  status: string
  recognition: { title: string; detail: string }
  map: {
    inputs: readonly [string, string]
    output: string
    caption: string
  }
}

/* ----------------------------- Achievements ----------------------------- */

export interface AwardEntry {
  id: string
  title: string
  detail: string
  period: string
}

/** Points at an education entry so the score is never typed twice. */
export interface AcademicHighlight {
  id: EducationId
  label: string
}

export interface AchievementsContent {
  eyebrow: string
  title: string
  description: string
  awardsHeading: string
  awards: readonly AwardEntry[]
  academicHeading: string
  academic: readonly AcademicHighlight[]
}

/* ------------------------------- Events -------------------------------- */

export interface EventEntry {
  id: string
  name: string
  host: string
  team: string
  recognition: string
  issuer: string
}

export interface EventsContent {
  eyebrow: string
  title: string
  description: string
  events: readonly EventEntry[]
}

/* ------------------------------- Contact ------------------------------- */

export interface ContactContent {
  eyebrow: string
  title: string
  description: string
  formTitle: string
  formNote: string
}