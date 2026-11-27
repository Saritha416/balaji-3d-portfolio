import { motion, useReducedMotion } from 'framer-motion'
import { SLIDER_MAX, formatDistance, type ModelId } from '@/utils/propagation'

const TX_X = 60
const GROUND_Y = 170
const TX_TOP_Y = 64
const RX_X_MIN = 170
const RX_X_MAX = 548
const RX_MAST = 30
const WAVE_RADII = [22, 42, 62, 82]
const DIM_Y = 204

function arcPath(cx: number, cy: number, r: number, halfAngleDeg = 48): string {
  const a = (halfAngleDeg * Math.PI) / 180
  const x1 = cx + r * Math.cos(-a)
  const y1 = cy + r * Math.sin(-a)
  const x2 = cx + r * Math.cos(a)
  const y2 = cy + r * Math.sin(a)
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`
}

interface LinkDiagramProps {
  modelId: ModelId
  color: string
  /** Slider position, 0..SLIDER_MAX. */
  position: number
  distance: number
  /** 0..1 relative received strength. */
  level: number
}

/** Side-view Tx → Rx link. The receiver slides away as distance grows. */
export function LinkDiagram({
  modelId,
  color,
  position,
  distance,
  level,
}: LinkDiagramProps) {
  const reduced = useReducedMotion()

  const rxX = RX_X_MIN + (position / SLIDER_MAX) * (RX_X_MAX - RX_X_MIN)
  const rxTopY = GROUND_Y - RX_MAST

  const directPath = `M${TX_X} ${TX_TOP_Y} L${rxX.toFixed(1)} ${rxTopY}`

  const txHeight = GROUND_Y - TX_TOP_Y
  const groundX = TX_X + (rxX - TX_X) * (txHeight / (txHeight + RX_MAST))
  const reflectedPath = `M${TX_X} ${TX_TOP_Y} L${groundX.toFixed(1)} ${GROUND_Y} L${rxX.toFixed(1)} ${rxTopY}`
  const showReflection = modelId === 'two-ray'

  return (
    <figure>
      <svg
        viewBox="0 0 600 232"
        role="img"
        aria-label={`Transmitter and receiver ${formatDistance(distance)} apart`}
        className="h-auto w-full"
      >
        {/* Ground */}
        <rect
          x={0}
          y={GROUND_Y}
          width={600}
          height={14}
          fill="rgba(47, 107, 255, 0.08)"
        />
        <line
          x1={0}
          x2={600}
          y1={GROUND_Y}
          y2={GROUND_Y}
          stroke="rgba(47, 107, 255, 0.55)"
          strokeWidth={1.4}
        />

        {/* Tx tower */}
        <g stroke="#7f9bd6" strokeWidth={1.6} fill="none">
          <path d={`M${TX_X - 14} ${GROUND_Y} L${TX_X} ${TX_TOP_Y} L${TX_X + 14} ${GROUND_Y}`} />
          <path d={`M${TX_X - 9} ${GROUND_Y - 38} H${TX_X + 9}`} />
          <path d={`M${TX_X - 5} ${GROUND_Y - 76} H${TX_X + 5}`} />
        </g>
        <circle cx={TX_X} cy={TX_TOP_Y} r={5} fill={color} />
        <text
          x={TX_X}
          y={TX_TOP_Y - 16}
          textAnchor="middle"
          fontSize={14}
          fill="#e6edff"
          className="font-mono"
        >
          Tx
        </text>

        {/* Radiating waves */}
        {WAVE_RADII.map((radius, i) => (
          <motion.path
            key={radius}
            d={arcPath(TX_X, TX_TOP_Y, radius)}
            fill="none"
            stroke={color}
            strokeWidth={1.8}
            strokeLinecap="round"
            initial={{ opacity: 0.1 }}
            animate={reduced ? { opacity: 0.4 } : { opacity: [0.1, 0.9, 0.1] }}
            transition={
              reduced
                ? undefined
                : {
                    duration: 2.4,
                    repeat: Infinity,
                    delay: i * 0.3,
                    ease: 'easeInOut',
                  }
            }
          />
        ))}

        {/* Ground-reflected path (two-ray model only) */}
        {showReflection ? (
          <g>
            <path
              d={reflectedPath}
              fill="none"
              stroke="#8b5cf6"
              strokeWidth={1.6}
              strokeDasharray="5 5"
              strokeOpacity={0.4 + 0.5 * level}
            />
            <circle cx={groundX} cy={GROUND_Y} r={3.5} fill="#8b5cf6" />
          </g>
        ) : null}

        {/* Direct path */}
        <path
          d={directPath}
          fill="none"
          stroke={color}
          strokeWidth={1.6}
          strokeOpacity={0.25 + 0.5 * level}
        />
        <path
          d={directPath}
          pathLength={1000}
          fill="none"
          stroke={color}
          strokeWidth={2}
          strokeLinecap="round"
          className="trace-flow"
        />

        {/* Rx mast */}
        <line
          x1={rxX}
          x2={rxX}
          y1={GROUND_Y}
          y2={rxTopY}
          stroke="#7f9bd6"
          strokeWidth={1.6}
        />
        <circle
          cx={rxX}
          cy={rxTopY}
          r={8 + 12 * level}
          fill={color}
          opacity={0.1 + 0.25 * level}
        />
        <circle cx={rxX} cy={rxTopY} r={4.5} fill={color} />
        <text
          x={rxX}
          y={rxTopY - 24}
          textAnchor="middle"
          fontSize={14}
          fill="#e6edff"
          className="font-mono"
        >
          Rx
        </text>

        {/* Distance dimension line */}
        <g stroke="#22d3ee" strokeWidth={1.2} strokeOpacity={0.7}>
          <path d={`M${TX_X} ${DIM_Y} H${rxX.toFixed(1)}`} />
          <path d={`M${TX_X} ${DIM_Y - 6} V${DIM_Y + 6}`} />
          <path d={`M${rxX.toFixed(1)} ${DIM_Y - 6} V${DIM_Y + 6}`} />
        </g>
        <text
          x={(TX_X + rxX) / 2}
          y={DIM_Y + 24}
          textAnchor="middle"
          fontSize={14}
          fill="#22d3ee"
          className="font-mono"
        >
          d = {formatDistance(distance)}
        </text>
      </svg>

      <figcaption className="mt-2 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
        <span className="flex items-center gap-2">
          <span
            className="h-0.5 w-5 rounded-full"
            style={{ background: color }}
          />
          Direct path
        </span>
        {showReflection ? (
          <span className="flex items-center gap-2">
            <span className="h-0.5 w-5 rounded-full border-t border-dashed border-signal-violet" />
            Ground-reflected path
          </span>
        ) : null}
      </figcaption>
    </figure>
  )
}