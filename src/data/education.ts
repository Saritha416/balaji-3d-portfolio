import type { EducationContent } from '@/types/credentials'

/** Displayed in this order (most recent first). */
export const educationContent: EducationContent = {
  eyebrow: '04 / Education',
  title: 'Education',
  description:
    'My academic path, from SSC to a B.Tech in Electronics and Communication Engineering.',
  entries: [
    {
      id: 'btech',
      qualification: 'B.Tech – Electronics and Communication Engineering',
      institution: 'Mohan Babu University',
      location: 'Tirupati',
      period: '2024 – 2028',
      score: { label: 'CGPA', value: 8.78, max: 10, decimals: 2, unit: '/ 10' },
      ongoing: true,
    },
    {
      id: 'intermediate',
      qualification: 'Intermediate',
      institution: 'Vamsi Junior College',
      location: 'Srikalahasti',
      period: '2022 – 2024',
      score: {
        label: 'Percentage',
        value: 97.3,
        max: 100,
        decimals: 1,
        unit: '%',
      },
    },
    {
      id: 'ssc',
      qualification: 'SSC',
      institution: 'Sri Swami Vivekananda High School',
      location: 'Srikalahasti',
      period: '2021 – 2022',
      score: {
        label: 'Percentage',
        value: 94.5,
        max: 100,
        decimals: 1,
        unit: '%',
      },
    },
  ],
}