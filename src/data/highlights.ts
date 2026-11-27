import type {
  AchievementsContent,
  CareerPathwayContent,
  EventsContent,
} from '@/types/highlights'

export const careerContent: CareerPathwayContent = {
  eyebrow: '06 / Career Pathway',
  title: 'Career Pathway',
  description: 'A career pathway completed with L&T EduTech.',
  provider: 'L&T EduTech',
  pathwayTitle: 'VLSI and Embedded System Design Engineer',
  status: 'Completed',
  recognition: {
    title: 'Appreciation letter',
    detail: 'Received for completing the career pathway.',
  },
  map: {
    inputs: ['VLSI', 'Embedded System'],
    output: 'Design Engineer',
    caption: 'The pathway title, visualised. This is not a curriculum diagram.',
  },
}

export const achievementsContent: AchievementsContent = {
  eyebrow: '07 / Achievements',
  title: 'Achievements',
  description: 'Recognition received and academic results so far.',
  awardsHeading: 'Recognition',
  awards: [
    {
      id: 'master-minds',
      title: 'Master Minds Certificate of Appreciation',
      detail: 'Recognising Intermediate board performance.',
      period: 'August 2023',
    },
  ],
  academicHeading: 'Academic performance',
  academic: [
    { id: 'btech', label: 'B.Tech CGPA' },
    { id: 'intermediate', label: 'Intermediate' },
    { id: 'ssc', label: 'SSC' },
  ],
}

export const eventsContent: EventsContent = {
  eyebrow: '08 / Events & Participation',
  title: 'Events & Participation',
  description: 'Events I have taken part in with my team.',
  events: [
    {
      id: 'yukthi-2026',
      name: 'YUKTHI 2026',
      host: 'Mohan Babu University',
      team: 'RoboHarvest',
      recognition: 'Certificate of Participation',
      issuer: 'Unstop',
    },
  ],
}