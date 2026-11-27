import type { ReactNode } from 'react'
import { Mail } from 'lucide-react'
import { aboutContent, siteConfig, socialLinks } from '@/data/portfolio'
import { getAboutStats } from '@/utils/stats'
import type { SocialId } from '@/types'
import { SectionShell } from '@/components/layout/SectionShell'
import { GitHubIcon, LinkedInIcon } from '@/components/ui/BrandIcons'
import { Button } from '@/components/ui/Button'
import { Chip } from '@/components/ui/Chip'
import { ChipAvatar } from '@/components/ui/ChipAvatar'
import { CountUp } from '@/components/ui/CountUp'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SpotlightCard } from '@/components/ui/SpotlightCard'

const socialIcons: Record<SocialId, ReactNode> = {
  email: <Mail size={18} aria-hidden="true" />,
  github: <GitHubIcon />,
  linkedin: <LinkedInIcon />,
}

/** Computed once from the data files (education, certifications, projects). */
const stats = getAboutStats()

export function About() {
  const { eyebrow, title, profileRole, status, profile, paragraphs, focusAreas } =
    aboutContent

  return (
    <SectionShell id="about" decor="right">
      <SectionHeading eyebrow={eyebrow} title={title} />

      <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Profile datasheet */}
        <Reveal className="lg:col-span-5">
          <SpotlightCard className="h-full">
            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-mute">
                <span>Profile / Datasheet</span>
                <span className="flex items-center gap-2 text-signal-cyan">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal-cyan" />
                  {status}
                </span>
              </div>

              <div className="mx-auto mt-6 h-44 w-44 sm:h-52 sm:w-52">
                <ChipAvatar initials={siteConfig.initials} />
              </div>

              <div className="mt-6 text-center">
                <h3 className="text-2xl font-bold tracking-tight">
                  {siteConfig.fullName}
                </h3>
                <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-signal-cyan">
                  {profileRole}
                </p>
              </div>

              <dl className="mt-7">
                {profile.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 border-t border-white/5 py-3"
                  >
                    <dt className="shrink-0 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
                      {row.label}
                    </dt>
                    <dd className="text-right text-sm font-medium text-ink sm:text-base">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Story, focus areas, stats, links */}
        <div className="flex flex-col gap-8 lg:col-span-7">
          <div className="space-y-5">
            {paragraphs.map((text, i) => (
              <Reveal key={text} delay={i * 0.08}>
                <p
                  className={
                    i === 0
                      ? 'text-lg leading-relaxed text-ink/90 sm:text-xl'
                      : 'text-base leading-relaxed text-mute sm:text-lg'
                  }
                >
                  {text}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-signal-cyan">
              Focus areas
            </p>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {focusAreas.map((area) => (
                <li key={area}>
                  <Chip>{area}</Chip>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat, i) => (
              <Reveal key={stat.id} delay={i * 0.08}>
                <GlassPanel className="h-full p-4 sm:p-5">
                  <p className="text-3xl font-bold tracking-tight sm:text-4xl">
                    <span className="gradient-text">
                      <CountUp to={stat.value} decimals={stat.decimals} />
                      {stat.suffix ?? ''}
                    </span>
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-mute sm:text-[11px]">
                    {stat.label}
                  </p>
                </GlassPanel>
              </Reveal>
            ))}
          </div>

          <Reveal className="flex flex-wrap gap-3">
            {socialLinks.map((link) => {
              const external = link.id !== 'email'
              return (
                <Button
                  key={link.id}
                  href={link.href}
                  variant="ghost"
                  icon={socialIcons[link.id]}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="px-5 py-2.5 text-sm sm:px-5 sm:py-2.5 sm:text-sm"
                >
                  {link.label}
                </Button>
              )
            })}
          </Reveal>
        </div>
      </div>
    </SectionShell>
  )
}