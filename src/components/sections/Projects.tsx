import type { ReactNode } from 'react'
import { projectsContent } from '@/data/projects'
import { socialLinks } from '@/data/portfolio'
import type { ProjectId } from '@/types/projects'
import { SectionShell } from '@/components/layout/SectionShell'
import { PropagationExplorer } from '@/components/projects/PropagationExplorer'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { RailwayGateVisual } from '@/components/projects/RailwayGateVisual'
import { GitHubIcon } from '@/components/ui/BrandIcons'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

const visuals: Record<ProjectId, ReactNode> = {
  propagation: <PropagationExplorer />,
  'railway-gate': <RailwayGateVisual />,
}

const layouts: Record<ProjectId, 'stacked' | 'split'> = {
  propagation: 'stacked',
  'railway-gate': 'split',
}

export function Projects() {
  const { eyebrow, title, description, projects } = projectsContent
  const github = socialLinks.find((link) => link.id === 'github')

  return (
    <SectionShell id="projects" decor="right">
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        description={description}
      />

      <div className="mt-12 space-y-8">
        {projects.map((project) => (
          <Reveal key={project.id}>
            <ProjectCard project={project} layout={layouts[project.id]}>
              {visuals[project.id]}
            </ProjectCard>
          </Reveal>
        ))}
      </div>

      {github ? (
        <Reveal className="mt-10 flex justify-center">
          <Button
            href={github.href}
            variant="ghost"
            icon={<GitHubIcon />}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub profile
          </Button>
        </Reveal>
      ) : null}
    </SectionShell>
  )
}