import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'
import type { ModelId, PropagationModel } from '@/utils/propagation'

interface ModelSelectorProps {
  models: readonly PropagationModel[]
  value: ModelId
  onChange: (id: ModelId) => void
}

export function ModelSelector({ models, value, onChange }: ModelSelectorProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Propagation model"
      className="grid gap-3 sm:grid-cols-3"
    >
      {models.map((model) => {
        const active = model.id === value

        return (
          <button
            key={model.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(model.id)}
            className={cn(
              'relative isolate overflow-hidden rounded-xl border p-4 text-left transition-colors duration-300',
              active
                ? 'border-transparent'
                : 'border-signal-blue/20 bg-navy-900/50 hover:border-signal-cyan/40',
            )}
          >
            {active ? (
              <motion.span
                layoutId="model-active"
                className="absolute inset-0 -z-10 rounded-xl bg-signal-blue/10"
                style={{
                  boxShadow: `inset 0 0 0 1px ${model.color}, 0 0 26px ${model.color}33`,
                }}
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            ) : null}

            <span className="flex items-center gap-2.5">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  background: model.color,
                  boxShadow: `0 0 10px ${model.color}`,
                }}
              />
              <span className="text-sm font-semibold text-ink sm:text-base">
                {model.shortName}
              </span>
            </span>
            <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
              {model.name}
            </span>
          </button>
        )
      })}
    </div>
  )
}