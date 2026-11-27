import type { NavLink } from '@/types'

/** One link per page section, in page order. */
export const mainNav: readonly NavLink[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'career', label: 'Career', href: '#career' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'events', label: 'Events', href: '#events' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

/** Section ids tracked by the scroll-spy. "home" is the Hero. */
export const spyIds: readonly string[] = [
  'home',
  ...mainNav.map((link) => link.id),
]