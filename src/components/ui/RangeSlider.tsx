import { useId } from 'react'

interface RangeSliderProps {
  label: string
  /** Formatted value shown at the right of the label. */
  valueText: string
  min: number
  max: number
  step: number
  value: number
  onChange: (value: number) => void
  minLabel?: string
  maxLabel?: string
  className?: string
}

export function RangeSlider({
  label,
  valueText,
  min,
  max,
  step,
  value,
  onChange,
  minLabel,
  maxLabel,
  className,
}: RangeSliderProps) {
  const id = useId()
  const percent = ((value - min) / (max - min)) * 100

  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-4">
        <label
          htmlFor={id}
          className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute"
        >
          {label}
        </label>
        <output
          htmlFor={id}
          className="font-mono text-sm tabular-nums text-signal-cyan"
        >
          {valueText}
        </output>
      </div>

      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={valueText}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-3 block h-5 w-full cursor-pointer appearance-none bg-transparent [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-void [&::-webkit-slider-thumb]:bg-signal-cyan [&::-webkit-slider-thumb]:shadow-[0_0_16px_rgba(34,211,238,0.8)] [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-void [&::-moz-range-thumb]:bg-signal-cyan [&::-moz-range-thumb]:shadow-[0_0_16px_rgba(34,211,238,0.8)]"
        style={{
          backgroundImage: `linear-gradient(90deg, #22d3ee 0%, #2f6bff ${percent}%, rgba(120,160,255,0.18) ${percent}%)`,
          backgroundSize: '100% 6px',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      {minLabel || maxLabel ? (
        <div className="mt-1 flex justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-mute/70">
          <span>{minLabel}</span>
          <span>{maxLabel}</span>
        </div>
      ) : null}
    </div>
  )
}