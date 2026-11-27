import type { ReactNode } from 'react'
import { Check, Copy, Mail, MapPin } from 'lucide-react'
import { contactContent } from '@/data/contact'
import { contactInfo, socialLinks } from '@/data/portfolio'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard'
import type { SocialId } from '@/types'
import { SectionShell } from '@/components/layout/SectionShell'
import { ContactChannel } from '@/components/contact/ContactChannel'
import { ContactForm } from '@/components/contact/ContactForm'
import { GitHubIcon, LinkedInIcon } from '@/components/ui/BrandIcons'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

const icons: Record<SocialId, ReactNode> = {
  email: <Mail size={20} aria-hidden="true" />,
  github: <GitHubIcon size={20} />,
  linkedin: <LinkedInIcon size={20} />,
}

export function Contact() {
  const { eyebrow, title, description, formTitle, formNote } = contactContent
  const { copied, failed, copy } = useCopyToClipboard()

  return (
    <SectionShell id="contact" decor="right">
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        description={description}
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-4 lg:col-span-5">
          {socialLinks.map((link, i) => {
            const isEmail = link.id === 'email'

            return (
              <Reveal key={link.id} delay={i * 0.08}>
                <ContactChannel
                  icon={icons[link.id]}
                  label={link.label}
                  value={link.display}
                  href={link.href}
                  external={!isEmail}
                  action={
                    isEmail ? (
                      <>
                        <button
                          type="button"
                          onClick={() => copy(contactInfo.email)}
                          aria-label="Copy email address"
                          className="glass inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-mute transition-colors duration-300 hover:border-signal-cyan/50 hover:text-signal-cyan"
                        >
                          {copied ? (
                            <Check size={15} aria-hidden="true" />
                          ) : (
                            <Copy size={15} aria-hidden="true" />
                          )}
                          <span className="hidden sm:inline">
                            {copied ? 'Copied' : failed ? 'Failed' : 'Copy'}
                          </span>
                        </button>
                        <span role="status" className="sr-only">
                          {copied
                            ? 'Email address copied'
                            : failed
                              ? 'Could not copy the email address'
                              : ''}
                        </span>
                      </>
                    ) : undefined
                  }
                />
              </Reveal>
            )
          })}

          <Reveal delay={socialLinks.length * 0.08}>
            <ContactChannel
              icon={<MapPin size={20} aria-hidden="true" />}
              label="Location"
              value={contactInfo.location}
            />
          </Reveal>
        </div>

        <Reveal delay={0.1} className="h-full lg:col-span-7">
          <GlassPanel className="h-full rounded-3xl p-6 sm:p-8">
            <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-signal-cyan">
              {formTitle}
            </h3>
            <div className="mt-6">
              <ContactForm email={contactInfo.email} note={formNote} />
            </div>
          </GlassPanel>
        </Reveal>
      </div>
    </SectionShell>
  )
}