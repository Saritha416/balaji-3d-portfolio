import type { ProjectsContent } from '@/types/projects'

export const projectsContent: ProjectsContent = {
  eyebrow: '03 / Projects',
  title: 'Featured Engineering Projects',
  description:
    'Two academic projects spanning wireless communication and embedded software engineering.',
  projects: [
    {
      id: 'propagation',
      index: '01',
      category: 'Wireless Communication · MATLAB Simulation',
      title:
        'Signal Power Variation Analysis in Analog Communication Systems using Distance-Based Propagation Models',
      summary:
        'Analyzes signal power variation across wireless propagation environments and compares propagation models graphically.',
      technology: ['MATLAB'],
      facts: [
        { label: 'Domain', value: 'Analog / wireless communication' },
        { label: 'Approach', value: 'Graphical model comparison' },
      ],
      implementedLabel: 'Models implemented',
      implemented: [
        'Free Space Path Loss (FSPL)',
        'Two-Ray Ground Reflection Model',
        'Log-Distance Path Loss Model',
      ],
    },
    {
      id: 'railway-gate',
      index: '02',
      category: 'Embedded Systems · Project-Based Learning',
      title: 'Automatic Railway Gate Control System Using LPC1768',
      summary:
        'A project-based learning report for the Embedded Software Engineering course, prepared in the Department of Electronics and Communication Engineering.',
      technology: ['LPC1768'],
      facts: [
        { label: 'Type', value: 'Project-Based Learning Report' },
        { label: 'Subject', value: 'Embedded Software Engineering' },
        {
          label: 'Department',
          value: 'Electronics and Communication Engineering',
        },
      ],
    },
  ],
}