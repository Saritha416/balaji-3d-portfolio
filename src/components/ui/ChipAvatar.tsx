import { useId } from 'react'
import { cn } from '@/lib/cn'

const PIN_COUNT = 6
const PIN_POSITIONS = Array.from(
  { length: PIN_COUNT },
  (_, i) => 44 + (i * 112) / (PIN_COUNT - 1),
)

interface ChipAvatarProps {
  initials: string
  className?: string
}

/** An IC-package style emblem showing the initials, used instead of a photo. */
export function ChipAvatar({ initials, className }: ChipAvatarProps) {
  const gradientId = useId()

  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label={`${initials} microchip emblem`}
      className={cn('h-full w-full', className)}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f1b45" />
          <stop offset="100%" stopColor="#050816" />
        </linearGradient>
      </defs>

      {/* Pins */}
      {PIN_POSITIONS.map((pos) => (
        <g key={pos} fill="#7f9bd6">
          <rect x={pos - 3} y={14} width={6} height={18} rx={1.5} />
          <rect x={pos - 3} y={168} width={6} height={18} rx={1.5} />
          <rect x={14} y={pos - 3} width={18} height={6} rx={1.5} />
          <rect x={168} y={pos - 3} width={18} height={6} rx={1.5} />
        </g>
      ))}

      {/* Package */}
      <rect
        x={30}
        y={30}
        width={140}
        height={140}
        rx={14}
        fill={`url(#${gradientId})`}
        stroke="#2f6bff"
        strokeWidth={1.5}
      />

      {/* Pin-1 marker */}
      <circle cx={43} cy={43} r={4} fill="#8b5cf6" />

      {/* Die glow + frame */}
      <rect
        x={55}
        y={55}
        width={90}
        height={90}
        rx={8}
        fill="rgba(34, 211, 238, 0.08)"
        className="animate-pulse"
      />
      <rect
        x={55}
        y={55}
        width={90}
        height={90}
        rx={8}
        fill="none"
        stroke="#22d3ee"
        strokeWidth={1.2}
      />

      <text
        x={100}
        y={100}
        textAnchor="middle"
        dominantBaseline="central"
        fill="#22d3ee"
        fontSize={34}
        fontWeight={700}
        fontFamily="'JetBrains Mono', ui-monospace, monospace"
        letterSpacing={2}
      >
        {initials}
      </text>
    </svg>
  )
}