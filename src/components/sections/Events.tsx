import { eventsContent } from '@/data/highlights'
import { SectionShell } from '@/components/layout/SectionShell'
import { EventPass } from '@/components/events/EventPass'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Events() {
  const { eyebrow, title, description, events } = eventsContent

  return (
    <SectionShell id="events" decor="left">
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        description={description}
      />

      <div className="mt-12 space-y-6">
        {events.map((event, i) => (
          <Reveal key={event.id} delay={i * 0.08}>
            <EventPass
              event={event}
              code={`EVT-${String(i + 1).padStart(2, '0')}`}
            />
          </Reveal>
        ))}
      </div>
    </SectionShell>
  )
}