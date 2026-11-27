import type { ReactNode } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'ghost'

interface ButtonProps extends Omit<HTMLMotionProps<'a'>, 'children'> {
  href: string
  variant?: Variant
  icon?: ReactNode
  children: ReactNode
}

const base =
  'group relative inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 sm:px-7 sm:py-3.5 sm:text-base'

const variants: Record<Variant, string> = {
  primary:
    'bg-linear-to-r from-signal-blue to-signal-cyan text-void shadow-[0_0_30px_rgba(34,211,238,0.35)] hover:shadow-[0_0_46px_rgba(34,211,238,0.55)]',
  ghost:
    'glass text-ink hover:border-signal-cyan/50 hover:text-signal-cyan',
}

export function Button({
  variant = 'primary',
  icon,
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <motion.a
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={cn(base, variants[variant], className)}
      {...props}
    >
      <span>{children}</span>
      {icon ? (
        <span className="transition-transform duration-300 group-hover:translate-x-0.5">
          {icon}
        </span>
      ) : null}
    </motion.a>
  )
}
