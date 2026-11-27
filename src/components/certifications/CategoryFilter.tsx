import { motion } from 'framer-motion'
import { LayoutGrid } from 'lucide-react'
import { categoryIcons } from '@/components/certifications/categoryIcons'
import { cn } from '@/lib/cn'
import type { CertCategory, CertCategoryId } from '@/types/credentials'

export type FilterId = 'all' | CertCategoryId

interface CategoryFilterProps {
  categories: readonly CertCategory[]
  counts: Record<FilterId, number>
  value: FilterId
  onChange: (id: FilterId) => void
}

interface FilterOption {
  id: FilterId
  label: string
  color: string
  Icon: typeof LayoutGrid
}

export function CategoryFilter({
  categories,
  counts,
  value,
  onChange,
}: CategoryFilterProps) {
  const options: FilterOption[] = [
    { id: 'all', label: 'All', color: '#22d3ee', Icon: LayoutGrid },
    ...categories.map((category) => ({
      id: category.id as FilterId,
      label: category.label,
      color: category.color,
      Icon: categoryIcons[category.icon],
    })),
  ]

  return (
    <div
      role="group"
      aria-label="Filter certifications by topic"
      className="flex flex-wrap gap-2.5"
    >
      {options.map(({ id, label, color, Icon }) => {
        const active = id === value

        return (
          <button
            key={id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(id)}
            className={cn(
              'relative isolate flex items-center gap-2 overflow-hidden rounded-full border px-4 py-2 font-mono text-xs transition-colors duration-300',
              active
                ? 'border-transparent text-ink'
                : 'border-signal-blue/20 bg-navy-900/50 text-mute hover:border-signal-cyan/40 hover:text-ink',
            )}
          >
            {active ? (
              <motion.span
                layoutId="cert-filter-active"
                className="absolute inset-0 -z-10 rounded-full bg-signal-blue/15"
                style={{
                  boxShadow: `inset 0 0 0 1px ${color}, 0 0 20px ${color}33`,
                }}
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            ) : null}
            <Icon
              size={15}
              aria-hidden="true"
              style={{ color: active ? color : undefined }}
            />
            {label}
            <span className="rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] tabular-nums text-mute">
              {counts[id]}
            </span>
          </button>
        )
      })}
    </div>
  )
}