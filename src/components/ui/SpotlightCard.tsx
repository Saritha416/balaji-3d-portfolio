import type { HTMLAttributes, PointerEvent } from 'react'
import { cn } from '@/lib/cn'

/** Glass card with a cyan spotlight that follows the pointer on hover. */
export function SpotlightCard({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <div
      {...props}
      onPointerMove={handleMove}
      className={cn(
        'glass group relative overflow-hidden rounded-2xl transition-colors duration-300 hover:border-signal-cyan/35',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(34,211,238,0.14), transparent 60%)',
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}