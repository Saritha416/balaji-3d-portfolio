import type { ReactNode } from 'react'
import { ArrowUp, Mail, MapPin } from 'lucide-react'
import { mainNav } from '@/data/navigation'
import {
  contactInfo,
  heroContent,
  siteConfig,
  socialLinks,
} from '@/data/portfolio'
import type { SocialId } from '@/types'
import { GitHubIcon, LinkedInIcon } from '@/components/ui/BrandIcons'
import { SignalWave } from '@/components/ui/SignalWave'

const icons: Record<SocialId, ReactNode> = {
  email: <Mail size={18} aria-hidden="true" />,
  github: <GitHubIcon />,
  linkedin: <LinkedInIcon />,
}

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-signal-blue/20 bg-void/70 backdrop-blur-sm">
      <SignalWave className="absolute inset-x-0 top-0 h-14 opacity-30" />

      <div className="relative mx-auto max-w-7xl px-5 pb-8 pt-20 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <a
              href="#home"
              aria-label={`${siteConfig.fullName}, back to top`}
              className="inline-flex items-center gap-3"
            >
              <span className="glow-cyan grid h-10 w-10 place-items-center rounded-lg border border-signal-cyan/40 bg-navy-900 font-mono text-sm font-bold text-signal-cyan">
                {siteConfig.initials}
              </span>
              <span className="text-xl font-semibold tracking-tight">
                {siteConfig.fullName}
              </span>
            </a>
            <p className="mt-5 font-mono text-sm text-signal-cyan">
              {heroContent.tagline}
            </p>
            <p className="mt-2 text-sm text-mute">{heroContent.role}</p>
            <p className="mt-4 flex items-center gap-2 text-sm text-mute">
              <MapPin
                size={14}
                aria-hidden="true"
                className="shrink-0 text-signal-cyan"
              />
              {contactInfo.location}
            </p>
          </div>

          {/* Sections */}
          <nav aria-label="Footer" className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-signal-violet">
              Sections
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {mainNav.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-sm text-mute transition-colors duration-300 hover:text-signal-cyan"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div className="md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-signal-violet">
              Connect
            </p>
            <ul className="mt-5 flex gap-3">
              {socialLinks.map((link) => {
                const external = link.id !== 'email'
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      aria-label={link.label}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="glass grid h-11 w-11 place-items-center rounded-xl text-mute transition-all duration-300 hover:-translate-y-0.5 hover:border-signal-cyan/50 hover:text-signal-cyan hover:shadow-[0_0_20px_rgba(34,211,238,0.25)]"
                    >
                      {icons[link.id]}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/5 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mute">
            © {year} {siteConfig.fullName}
          </p>
          <a
            href="#home"
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-mute transition-colors duration-300 hover:text-signal-cyan"
          >
            Back to top
            <ArrowUp
              size={14}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  )
}