import { useMemo, useState } from 'react'
import { Info } from 'lucide-react'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { RangeSlider } from '@/components/ui/RangeSlider'
import { LinkDiagram } from '@/components/projects/LinkDiagram'
import { ModelSelector } from '@/components/projects/ModelSelector'
import { PathLossChart } from '@/components/projects/PathLossChart'
import { SignalMeter } from '@/components/projects/SignalMeter'
import { cn } from '@/lib/cn'
import {
  ASSUMPTIONS,
  DISTANCE_RANGE,
  EXPONENT_RANGE,
  MODELS,
  SLIDER_MAX,
  buildCurve,
  criticalDistance,
  formatDistance,
  receivedPower,
  signalLevel,
  sliderToDistance,
  type ModelId,
} from '@/utils/propagation'

const DEFAULT_POSITION = 500

const assumptionRows = [
  ['Frequency', ASSUMPTIONS.frequencyLabel],
  ['Tx power', `${ASSUMPTIONS.txPowerDbm} dBm`],
  ['Antenna gains', `${ASSUMPTIONS.antennaGainDbi} dBi`],
  ['Tx height', `${ASSUMPTIONS.txHeightM} m`],
  ['Rx height', `${ASSUMPTIONS.rxHeightM} m`],
  ['Reference d0', `${ASSUMPTIONS.referenceDistanceM} m`],
] as const

interface ReadoutProps {
  label: string
  value: string
  unit: string
  accent?: boolean
}

function Readout({ label, value, unit, accent }: ReadoutProps) {
  return (
    <div className="rounded-xl border border-white/5 bg-void/40 p-4">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
        {label}
      </p>
      <p className="mt-2 font-mono text-2xl font-semibold tabular-nums sm:text-3xl">
        <span className={accent ? 'gradient-text' : 'text-ink'}>{value}</span>
        <span className="ml-1.5 text-xs font-normal text-mute">{unit}</span>
      </p>
    </div>
  )
}

/** Interactive illustration of three standard path-loss models (sample data). */
export function PropagationExplorer() {
  const [modelId, setModelId] = useState<ModelId>('fspl')
  const [position, setPosition] = useState(DEFAULT_POSITION)
  const [exponent, setExponent] = useState<number>(ASSUMPTIONS.defaultExponent)

  const model = MODELS.find((m) => m.id === modelId) ?? MODELS[0]
  const distance = sliderToDistance(position)
  const criticalM = criticalDistance()

  const curves = useMemo(
    () => MODELS.map((m) => ({ model: m, points: buildCurve(m, exponent) })),
    [exponent],
  )

  const readings = MODELS.map((m) => {
    const loss = m.loss(distance, exponent)
    return { model: m, loss, power: receivedPower(loss) }
  })
  const current = readings.find((r) => r.model.id === modelId) ?? readings[0]
  const level = signalLevel(current.power)

  return (
    <div className="space-y-6">
      {/* Sample-data notice */}
      <div
        role="note"
        className="flex items-start gap-3 rounded-xl border border-signal-violet/35 bg-signal-violet/10 p-4 text-sm leading-relaxed text-ink/90"
      >
        <Info
          size={18}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-signal-violet"
        />
        <p>
          <span className="mr-2 rounded-md bg-signal-violet/20 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-signal-violet">
            Sample data
          </span>
          This explorer is an interactive illustration. Curves and readings are
          computed live in your browser from standard textbook formulas using
          illustrative assumptions (listed below). They are not measurements,
          and they are not the parameters or results of the MATLAB project.
        </p>
      </div>

      <ModelSelector models={MODELS} value={modelId} onChange={setModelId} />

      {/* Equation */}
      <div className="rounded-xl border border-white/5 bg-void/40 p-4 sm:p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">
          Model equation
        </p>
        <code className="mt-2 block overflow-x-auto whitespace-nowrap font-mono text-sm text-signal-cyan sm:text-base">
          {model.formula}
        </code>
        <p className="mt-1.5 font-mono text-[11px] text-mute">
          {model.variables}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-mute sm:text-base">
          {model.description}
        </p>
        {model.id === 'two-ray' ? (
          <p className="mt-2 font-mono text-xs text-signal-blue">
            With the assumed antenna heights, dc ≈ {formatDistance(criticalM)}.
            Below dc, this demo uses the free-space loss.
          </p>
        ) : null}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Chart and controls */}
        <div className="space-y-5 lg:col-span-7">
          <GlassPanel className="p-4 sm:p-5">
            <PathLossChart
              curves={curves}
              selectedId={modelId}
              distance={distance}
              exponent={exponent}
              onPositionChange={setPosition}
            />
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-mute/80">
              Tip: click or drag on the graph to move the receiver.
            </p>
          </GlassPanel>

          <GlassPanel className="space-y-6 p-5">
            <RangeSlider
              label="Distance (log scale)"
              valueText={formatDistance(distance)}
              min={0}
              max={SLIDER_MAX}
              step={1}
              value={position}
              onChange={setPosition}
              minLabel={`${DISTANCE_RANGE.min} m`}
              maxLabel={`${DISTANCE_RANGE.max / 1000} km`}
            />
            <RangeSlider
              label="Path-loss exponent n (log-distance only)"
              valueText={exponent.toFixed(1)}
              min={EXPONENT_RANGE.min}
              max={EXPONENT_RANGE.max}
              step={EXPONENT_RANGE.step}
              value={exponent}
              onChange={setExponent}
              minLabel={`n = ${EXPONENT_RANGE.min.toFixed(1)}`}
              maxLabel={`n = ${EXPONENT_RANGE.max.toFixed(1)}`}
              className={cn(
                'transition-opacity duration-300',
                modelId !== 'log-distance' && 'opacity-60',
              )}
            />
          </GlassPanel>
        </div>

        {/* Diagram, readouts, comparison */}
        <div className="space-y-5 lg:col-span-5">
          <GlassPanel className="p-4 sm:p-5">
            <LinkDiagram
              modelId={modelId}
              color={model.color}
              position={position}
              distance={distance}
              level={level}
            />
          </GlassPanel>

          <div className="grid grid-cols-2 gap-3">
            <Readout
              label="Path loss"
              value={current.loss.toFixed(1)}
              unit="dB"
            />
            <Readout
              label="Received power"
              value={current.power.toFixed(1)}
              unit="dBm"
              accent
            />
          </div>

          <GlassPanel className="flex items-center justify-between gap-4 p-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
                Relative signal strength
              </p>
              <p className="mt-1 text-xs text-mute/80">
                Indicator within the graph range only.
              </p>
            </div>
            <SignalMeter level={level} color={model.color} />
          </GlassPanel>

          <GlassPanel className="overflow-x-auto p-4">
            <table className="w-full min-w-72 text-left text-sm">
              <caption className="mb-3 text-left font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
                All models at {formatDistance(distance)}
              </caption>
              <thead className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
                <tr>
                  <th className="pb-2 font-medium">Model</th>
                  <th className="pb-2 text-right font-medium">Loss (dB)</th>
                  <th className="pb-2 text-right font-medium">Rx (dBm)</th>
                </tr>
              </thead>
              <tbody>
                {readings.map((reading) => (
                  <tr
                    key={reading.model.id}
                    className={cn(
                      'border-t border-white/5',
                      reading.model.id === modelId && 'bg-signal-blue/10',
                    )}
                  >
                    <td className="py-2.5 pl-2 pr-2">
                      <span className="flex items-center gap-2">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ background: reading.model.color }}
                        />
                        {reading.model.shortName}
                      </span>
                    </td>
                    <td className="py-2.5 text-right font-mono tabular-nums">
                      {reading.loss.toFixed(1)}
                    </td>
                    <td className="py-2.5 pr-2 text-right font-mono tabular-nums">
                      {reading.power.toFixed(1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </GlassPanel>
        </div>
      </div>

      {/* Assumptions */}
      <div className="rounded-xl border border-white/5 bg-void/40 p-4 sm:p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">
          Illustrative assumptions used by this demo
        </p>
        <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:grid-cols-6">
          {assumptionRows.map(([label, value]) => (
            <div key={label}>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
                {label}
              </dt>
              <dd className="mt-1 font-mono text-sm text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}