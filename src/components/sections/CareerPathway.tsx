import { BadgeCheck, FileCheck } from 'lucide-react'
import { careerContent } from '@/data/highlights'
import { SectionShell } from '@/components/layout/SectionShell'
import { PathwayMap } from '@/components/career/PathwayMap'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SpotlightCard } from '@/components/ui/SpotlightCard'

export function CareerPathway() {
  const {
    eyebrow,
    title,
    description,
    provider,
    pathwayTitle,
    status,
    recognition,
    map,
  } = careerContent

  return (
    <SectionShell id="career" decor="left">
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        description={description}
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="h-full lg:col-span-7">
          <SpotlightCard className="h-full rounded-3xl">
            <article className="flex h-full flex-col p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span className="rounded-md border border-signal-cyan/30 bg-signal-cyan/10 px-2 py-1 text-signal-cyan">
                  PTH-01
                </span>
                <span className="text-mute">Career pathway · {provider}</span>
              </div>

              <h3 className="mt-6 text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
                {pathwayTitle}
              </h3>

              <p className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-signal-cyan/30 bg-signal-cyan/10 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-signal-cyan">
                <BadgeCheck size={16} aria-hidden="true" />
                {status}
              </p>

              <div className="mt-auto pt-10">
                <div className="flex items-start gap-4 rounded-2xl border border-signal-violet/30 bg-signal-violet/10 p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-signal-violet/40 bg-navy-900/80 text-signal-violet">
                    <FileCheck size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-signal-violet">
                      Recognition
                    </p>
                    <p className="mt-1 text-lg font-semibold">
                      {recognition.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-mute">
                      {recognition.detail}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.1} className="h-full lg:col-span-5">
          <GlassPanel className="flex h-full items-center p-5 sm:p-7">
            <PathwayMap
              inputs={map.inputs}
              output={map.output}
              caption={map.caption}
            />
          </GlassPanel>
        </Reveal>
      </div>
    </SectionShell>
  )
}