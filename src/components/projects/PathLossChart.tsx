import { useId, type PointerEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  DISTANCE_RANGE,
  POWER_RANGE,
  SLIDER_MAX,
  criticalDistance,
  distanceToFraction,
  formatDistance,
  receivedPower,
  type CurvePoint,
  type ModelId,
  type PropagationModel,
} from '@/utils/propagation'

const W = 640
const H = 360
const M = { left: 58, right: 18, top: 20, bottom: 50 }
const PLOT_W = W - M.left - M.right
const PLOT_H = H - M.top - M.bottom

const X_TICKS = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000]
const X_LABELED = new Set([10, 100, 1000, 5000])
const Y_TICKS = [-140, -120, -100, -80, -60, -40, -20]

const xAt = (distance: number) =>
  M.left + distanceToFraction(distance) * PLOT_W

const yAt = (power: number) =>
  M.top +
  ((POWER_RANGE.max - power) / (POWER_RANGE.max - POWER_RANGE.min)) * PLOT_H

const toPath = (points: CurvePoint[]) =>
  points
    .map(
      (p, i) =>
        `${i === 0 ? 'M' : 'L'}${xAt(p.distance).toFixed(1)} ${yAt(p.power).toFixed(1)}`,
    )
    .join(' ')

const tickLabel = (distance: number) =>
  distance >= 1000 ? `${distance / 1000} km` : `${distance} m`

export interface Curve {
  model: PropagationModel
  points: CurvePoint[]
}

interface PathLossChartProps {
  curves: readonly Curve[]
  selectedId: ModelId
  distance: number
  exponent: number
  /** Called with a slider position (0..SLIDER_MAX) when the plot is clicked. */
  onPositionChange: (position: number) => void
}

export function PathLossChart({
  curves,
  selectedId,
  distance,
  exponent,
  onPositionChange,
}: PathLossChartProps) {
  const reduced = useReducedMotion()
  const clipId = `plot-clip-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

  const ordered = [...curves].sort(
    (a, b) =>
      Number(a.model.id === selectedId) - Number(b.model.id === selectedId),
  )

  const xd = xAt(distance)
  const dc = criticalDistance()
  const showCritical =
    selectedId === 'two-ray' &&
    dc >= DISTANCE_RANGE.min &&
    dc <= DISTANCE_RANGE.max

  const labelOnLeft = xd > W / 2

  const handlePointer = (event: PointerEvent<SVGRectElement>) => {
    const svg = event.currentTarget.ownerSVGElement
    if (!svg) return
    const rect = svg.getBoundingClientRect()
    const px = ((event.clientX - rect.left) / rect.width) * W
    const fraction = Math.min(1, Math.max(0, (px - M.left) / PLOT_W))
    onPositionChange(Math.round(fraction * SLIDER_MAX))
  }

  return (
    <figure>
      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label="Graph of received power in dBm against distance on a logarithmic axis for three propagation models. Illustrative sample data."
          className="h-auto w-full min-w-130"
        >
          <defs>
            <clipPath id={clipId}>
              <rect x={M.left} y={M.top} width={PLOT_W} height={PLOT_H} />
            </clipPath>
          </defs>

          {/* Plot background */}
          <rect
            x={M.left}
            y={M.top}
            width={PLOT_W}
            height={PLOT_H}
            rx={6}
            fill="rgba(2, 4, 10, 0.45)"
          />

          {/* Grid */}
          {Y_TICKS.map((tick) => (
            <g key={`y-${tick}`}>
              <line
                x1={M.left}
                x2={M.left + PLOT_W}
                y1={yAt(tick)}
                y2={yAt(tick)}
                stroke="rgba(96, 140, 255, 0.12)"
              />
              <text
                x={M.left - 8}
                y={yAt(tick)}
                textAnchor="end"
                dominantBaseline="central"
                fontSize={12}
                fill="#8a97b8"
                className="font-mono"
              >
                {tick}
              </text>
            </g>
          ))}

          {X_TICKS.map((tick) => (
            <g key={`x-${tick}`}>
              <line
                x1={xAt(tick)}
                x2={xAt(tick)}
                y1={M.top}
                y2={M.top + PLOT_H}
                stroke={
                  X_LABELED.has(tick)
                    ? 'rgba(96, 140, 255, 0.2)'
                    : 'rgba(96, 140, 255, 0.08)'
                }
              />
              {X_LABELED.has(tick) ? (
                <text
                  x={xAt(tick)}
                  y={M.top + PLOT_H + 18}
                  textAnchor="middle"
                  fontSize={12}
                  fill="#8a97b8"
                  className="font-mono"
                >
                  {tickLabel(tick)}
                </text>
              ) : null}
            </g>
          ))}

          {/* Axis titles */}
          <text
            x={M.left + PLOT_W / 2}
            y={H - 8}
            textAnchor="middle"
            fontSize={12}
            fill="#8a97b8"
            className="font-mono"
            letterSpacing={1.5}
          >
            DISTANCE (LOG SCALE)
          </text>
          <text
            x={14}
            y={M.top + PLOT_H / 2}
            textAnchor="middle"
            fontSize={12}
            fill="#8a97b8"
            className="font-mono"
            letterSpacing={1.5}
            transform={`rotate(-90 14 ${M.top + PLOT_H / 2})`}
          >
            RECEIVED POWER (dBm)
          </text>

          {/* Sample-data watermark */}
          <text
            x={M.left + PLOT_W / 2}
            y={M.top + PLOT_H / 2}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={44}
            fontWeight={700}
            letterSpacing={10}
            fill="rgba(255,255,255,0.035)"
            className="font-mono"
          >
            SAMPLE DATA
          </text>

          {/* Curves */}
          <g clipPath={`url(#${clipId})`}>
            {showCritical ? (
              <line
                x1={xAt(dc)}
                x2={xAt(dc)}
                y1={M.top}
                y2={M.top + PLOT_H}
                stroke="#2f6bff"
                strokeDasharray="4 5"
                strokeOpacity={0.7}
              />
            ) : null}

            {ordered.map(({ model, points }) => {
              const selected = model.id === selectedId
              return (
                <motion.path
                  key={model.id}
                  d={toPath(points)}
                  fill="none"
                  stroke={model.color}
                  strokeWidth={selected ? 2.8 : 1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={selected ? 1 : 0.38}
                  style={
                    selected
                      ? { filter: `drop-shadow(0 0 6px ${model.color})` }
                      : undefined
                  }
                  initial={reduced ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: 'easeOut' }}
                />
              )
            })}
          </g>

          {showCritical ? (
            <text
              x={xAt(dc) + 6}
              y={M.top + PLOT_H - 8}
              fontSize={12}
              fill="#7aa2ff"
              className="font-mono"
            >
              dc ≈ {formatDistance(dc)}
            </text>
          ) : null}

          {/* Current-distance marker */}
          <line
            x1={xd}
            x2={xd}
            y1={M.top}
            y2={M.top + PLOT_H}
            stroke="#22d3ee"
            strokeOpacity={0.55}
            strokeDasharray="3 4"
          />
          {ordered.map(({ model }) => {
            const selected = model.id === selectedId
            return (
              <circle
                key={`dot-${model.id}`}
                cx={xd}
                cy={yAt(receivedPower(model.loss(distance, exponent)))}
                r={selected ? 5.5 : 3.5}
                fill={model.color}
                stroke="#02040a"
                strokeWidth={1.5}
              />
            )
          })}
          <text
            x={labelOnLeft ? xd - 8 : xd + 8}
            y={M.top + 16}
            textAnchor={labelOnLeft ? 'end' : 'start'}
            fontSize={12}
            fill="#22d3ee"
            className="font-mono"
          >
            d = {formatDistance(distance)}
          </text>

          {/* Click / drag target */}
          <rect
            x={M.left}
            y={M.top}
            width={PLOT_W}
            height={PLOT_H}
            fill="transparent"
            className="cursor-crosshair"
            onPointerDown={handlePointer}
            onPointerMove={(event) => {
              if (event.pointerType === 'mouse' && event.buttons === 1) {
                handlePointer(event)
              }
            }}
          />
        </svg>
      </div>

      <figcaption className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
        {curves.map(({ model }) => (
          <span key={model.id} className="flex items-center gap-2">
            <span
              className="h-0.5 w-5 rounded-full"
              style={{ background: model.color }}
            />
            {model.shortName}
          </span>
        ))}
        <span className="text-signal-violet">Illustrative sample data</span>
      </figcaption>
    </figure>
  )
}