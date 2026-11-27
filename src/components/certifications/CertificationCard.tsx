import { ArrowUpRight } from 'lucide-react'
import { categoryIcons } from '@/components/certifications/categoryIcons'
import { SpotlightCard } from '@/components/ui/SpotlightCard'
import type { CertCategory, Certification } from '@/types/credentials'

interface CertificationCardProps {
  certification: Certification
  category: CertCategory
  /** Display label such as "CERT-01". */
  code: string
}

export function CertificationCard({
  certification,
  category,
  code,
}: CertificationCardProps) {
  const { issuer, title, platform, credentialUrl } = certification
  const Icon = categoryIcons[category.icon]

  return (
    <SpotlightCard className="h-full">
      <article className="relative flex h-full flex-col p-5 sm:p-6">
        <span
          aria-hidden="true"
          className="absolute inset-x-5 top-0 h-px"
          style={{
            background: `linear-gradient(90deg, transparent, ${category.color}, transparent)`,
          }}
        />

        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-signal-violet">
            {code}
          </span>
          <span
            aria-hidden="true"
            className="grid h-10 w-10 place-items-center rounded-xl border bg-navy-900/80"
            style={{
              color: category.color,
              borderColor: `${category.color}55`,
              boxShadow: `0 0 18px ${category.color}22`,
            }}
          >
            <Icon size={19} />
          </span>
        </div>

        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-signal-cyan">
          {issuer}
        </p>
        <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight">
          {title}
        </h3>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          <span
            className="rounded-md border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em]"
            style={{
              color: category.color,
              borderColor: `${category.color}44`,
              background: `${category.color}12`,
            }}
          >
            {category.label}
          </span>
          {platform ? (
            <span className="rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
              {platform}
            </span>
          ) : null}
        </div>

        {credentialUrl ? (
          <a
            href={credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-signal-cyan transition-colors hover:text-ink"
          >
            View credential
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        ) : null}
      </article>
    </SpotlightCard>
  )
}