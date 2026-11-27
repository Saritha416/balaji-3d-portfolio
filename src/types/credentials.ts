/* ------------------------------ Education ------------------------------ */

export type EducationId = 'btech' | 'intermediate' | 'ssc'

export interface EducationScore {
  /** Label shown under the ring, e.g. "CGPA". */
  label: string
  value: number
  /** 10 for a CGPA out of 10, 100 for a percentage. */
  max: number
  decimals: number
  /** Shown beside the number, e.g. "/ 10" or "%". */
  unit: string
}

export interface EducationEntry {
  id: EducationId
  qualification: string
  institution: string
  location: string
  period: string
  score: EducationScore
  ongoing?: boolean
}

export interface EducationContent {
  eyebrow: string
  title: string
  description: string
  entries: readonly EducationEntry[]
}

/* --------------------------- Certifications --------------------------- */

export type CertCategoryId = 'iot' | 'ai' | 'security' | 'design'

export type CertIcon = 'cpu' | 'brain' | 'shield' | 'palette'

export interface CertCategory {
  id: CertCategoryId
  label: string
  icon: CertIcon
  color: string
}

export interface Certification {
  id: string
  issuer: string
  title: string
  category: CertCategoryId
  /** Only set where the platform was stated by the student. */
  platform?: string
  /** Optional. A "View credential" link appears only when this is set. */
  credentialUrl?: string
}

export interface CertificationsContent {
  eyebrow: string
  title: string
  description: string
  footnote: string
  categories: readonly CertCategory[]
  certifications: readonly Certification[]
}