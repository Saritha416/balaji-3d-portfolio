export type Vec3 = [number, number, number]

export interface NavLink {
  id: string
  label: string
  href: string
}

export interface CtaLink {
  label: string
  href: string
}

export interface SiteConfig {
  fullName: string
  shortName: string
  initials: string
}

export interface HeroContent {
  badge: string
  firstName: string
  lastName: string
  role: string
  tagline: string
  intro: string
  keywords: readonly string[]
  primaryCta: CtaLink
  secondaryCta: CtaLink
}

/* ---------------------------- Phase 2 ---------------------------- */

export type SocialId = 'email' | 'github' | 'linkedin'

export interface SocialLink {
  id: SocialId
  label: string
  href: string
  /** Human-readable form, used later in the Contact section. */
  display: string
}

export interface ContactInfo {
  email: string
  location: string
}

export interface ProfileRow {
  label: string
  value: string
}

export interface StatItem {
  id: string
  label: string
  value: number
  decimals?: number
  suffix?: string
}

export interface AboutContent {
  eyebrow: string
  title: string
  profileRole: string
  status: string
  profile: readonly ProfileRow[]
  paragraphs: readonly string[]
  focusAreas: readonly string[]
  stats: readonly StatItem[]
}

export type SkillIcon = 'radio' | 'code' | 'wrench' | 'sparkles'

export interface SkillCategory {
  id: string
  title: string
  icon: SkillIcon
  items: readonly string[]
  /** Featured categories render as wide tiles with a signal-wave backdrop. */
  featured?: boolean
}

export interface SkillsContent {
  eyebrow: string
  title: string
  description: string
  categories: readonly SkillCategory[]
}