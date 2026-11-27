import { cn } from '@/lib/cn'

const WIDTH = 2400
const HEIGHT = 160
const STEPS = 240

function buildPath(amplitude: number, cycles: number, phase: number): string {
  let d = ''
  for (let i = 0; i <= STEPS; i++) {
    const x = (i / STEPS) * WIDTH
    const y =
      HEIGHT / 2 +
      Math.sin((i / STEPS) * cycles * Math.PI * 2 + phase) * amplitude
    d += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)} `
  }
  return d.trim()
}

/**
 * `cycles` must be even so the first and second half of the path are
 * identical, which makes the scrolling loop seamless.
 */
const LAYERS = [
  {
    d: buildPath(34, 6, 0),
    color: 'rgba(34, 211, 238, 0.6)',
    width: 1.6,
    duration: 18,
  },
  {
    d: buildPath(22, 8, 1.2),
    color: 'rgba(47, 107, 255, 0.5)',
    width: 1.4,
    duration: 26,
  },
  {
    d: buildPath(16, 10, 2.4),
    color: 'rgba(139, 92, 246, 0.45)',
    width: 1.2,
    duration: 34,
  },
]

interface SignalWaveProps {
  className?: string
}

export function SignalWave({ className }: SignalWaveProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('fade-x pointer-events-none relative overflow-hidden', className)}
    >
      {LAYERS.map((layer, i) => (
        <div
          key={i}
          className="wave-scroll absolute inset-y-0 left-0 w-[200%]"
          style={{ animationDuration: `${layer.duration}s` }}
        >
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            preserveAspectRatio="none"
            className="h-full w-full"
            fill="none"
          >
            <path
              d={layer.d}
              stroke={layer.color}
              strokeWidth={layer.width}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ filter: `drop-shadow(0 0 6px ${layer.color})` }}
            />
          </svg>
        </div>
      ))}
    </div>
  )
}