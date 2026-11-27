import { GlassPanel } from '@/components/ui/GlassPanel'
import { SectionHeading } from '@/components/ui/SectionHeading'

interface SectionPlaceholderProps {
  id: string
  eyebrow: string
  title: string
}

/** Temporary stand-in so navbar links scroll somewhere. Replaced in later phases. */
export function SectionPlaceholder({
  id,
  eyebrow,
  title,
}: SectionPlaceholderProps) {
  return (
    <section id={id} className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <GlassPanel className="mt-10 p-8 font-mono text-sm text-mute">
          {'// Section under construction. Coming in a later phase.'}
        </GlassPanel>
      </div>
    </section>
  )
}