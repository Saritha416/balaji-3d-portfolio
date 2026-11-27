import { cn } from '@/lib/cn'

const BARS = 5

interface SignalMeterProps {
  /** 0..1 relative strength. */
  level: number
  color: string
}

export function SignalMeter({ level, color }: SignalMeterProps) {
  const lit = Math.ceil(level * BARS)

  return (
    <div
      role="img"
      aria-label={`Relative signal strength: ${lit} of ${BARS} bars`}
      className="flex h-8 items-end gap-1.5"
    >
      {Array.from({ length: BARS }, (_, i) => {
        const on = i < lit
        return (
          <span
            key={i}
            className={cn(
              'w-2.5 rounded-sm transition-all duration-300',
              !on && 'bg-white/10',
            )}
            style={{
              height: `${34 + i * 16}%`,
              background: on ? color : undefined,
              boxShadow: on ? `0 0 10px ${color}88` : undefined,
            }}
          />
        )
      })}
    </div>
  )
}