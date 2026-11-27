import { cn } from '@/lib/cn'

const BARS = [0.4, 0.9, 0.55, 1, 0.7, 0.35, 0.85, 0.5]

interface HudChipProps {
  className?: string
}

/** Purely decorative status readout. */
export function HudChip({ className }: HudChipProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'glass flex items-center gap-4 rounded-xl px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-mute',
        className,
      )}
    >
      <div className="flex h-6 items-end gap-0.75">
        {BARS.map((height, i) => (
          <span
            key={i}
            className="eq-bar w-0.75 rounded-full bg-signal-cyan"
            style={{ height: `${height * 100}%`, animationDelay: `${i * -0.17}s` }}
          />
        ))}
      </div>
      <div className="leading-relaxed">
        <p className="text-signal-cyan">Live Signal</p>
        <p>Tx / Rx</p>
      </div>
    </div>
  )
}