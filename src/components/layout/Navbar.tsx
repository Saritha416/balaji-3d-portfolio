import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { mainNav, spyIds } from '@/data/navigation'
import { siteConfig } from '@/data/portfolio'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/cn'

export function Navbar() {
  const [scrolled, setScrolled] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY > 24 : false,
  )
  const [open, setOpen] = useState(false)
  const isDesktop = useMediaQuery('(min-width: 1280px)')
  const menuOpen = open && !isDesktop
  const active = useActiveSection(spyIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          'transition-all duration-300',
          scrolled || menuOpen
            ? 'glass-strong border-x-0 border-t-0'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 md:h-20">
          {/* Logo */}
          <a
            href="#home"
            aria-label={`${siteConfig.fullName}, back to top`}
            className="flex items-center gap-3"
            onClick={() => setOpen(false)}
          >
            <span className="glow-cyan grid h-9 w-9 place-items-center rounded-lg border border-signal-cyan/40 bg-navy-900 font-mono text-sm font-bold text-signal-cyan">
              {siteConfig.initials}
            </span>
            <span className="hidden text-lg font-semibold tracking-tight sm:block">
              {siteConfig.shortName}
              <span className="text-signal-cyan">.</span>
            </span>
          </a>

          {/* Desktop links (xl and up, so all nine fit) */}
          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {mainNav.map((link) => {
                const isActive = active === link.id
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'relative isolate block rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
                        isActive ? 'text-ink' : 'text-mute hover:text-ink',
                      )}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-0 -z-10 rounded-full bg-signal-blue/15 ring-1 ring-signal-cyan/30"
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 30,
                          }}
                        />
                      ) : null}
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Menu toggle (below xl) */}
          <button
            type="button"
            className="glass grid h-10 w-10 place-items-center rounded-lg text-ink xl:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile / tablet menu */}
        <AnimatePresence>
          {menuOpen ? (
            <motion.nav
              id="mobile-menu"
              aria-label="Mobile"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="max-h-[calc(100svh-5rem)] overflow-y-auto px-5 pb-5 xl:hidden"
            >
              <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {mainNav.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={active === link.id ? 'location' : undefined}
                      className={cn(
                        'block rounded-xl px-4 py-3 text-base font-medium transition-colors',
                        active === link.id
                          ? 'bg-signal-blue/15 text-signal-cyan'
                          : 'text-mute hover:bg-white/5 hover:text-ink',
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  )
}