export type ProjectId = 'propagation' | 'railway-gate'

export interface ProjectFact {
  label: string
  value: string
}

export interface Project {
  id: ProjectId
  /** Two-digit display number, e.g. "01". */
  index: string
  category: string
  title: string
  summary: string
  technology: readonly string[]
  facts: readonly ProjectFact[]
  /** Optional list of verified deliverables shown under the facts. */
  implementedLabel?: string
  implemented?: readonly string[]
}

export interface ProjectsContent {
  eyebrow: string
  title: string
  description: string
  projects: readonly Project[]
}