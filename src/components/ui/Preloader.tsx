import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export function Preloader() {
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const duration = 1800
    const interval = 20
    const increment = (interval / duration) * 100

    const timer = window.setInterval(() => {
      setProgress((current) => {
        const next = Math.min(current + increment, 100)

        if (next >= 100) {
          window.clearInterval(timer)
          window.setTimeout(() => setVisible(false), 350)
        }

        return next
      })
    }, interval)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#02040a]"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="relative mx-auto mb-8 h-28 w-28">
              <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-cyan-400 border-r-violet-500" />
              <div className="absolute inset-3 overflow-hidden rounded-full border border-cyan-400/40">
                <img
                  src="/images/balaji.png"
                  alt="Balaji"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <h1 className="text-2xl font-bold tracking-widest text-white">
              BANGARIGARI BALAJI
            </h1>

            <p className="mt-3 font-mono text-xs uppercase tracking-[0.3em] text-cyan-400">
              Initializing Experience
            </p>

            <div className="mx-auto mt-8 h-1 w-64 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-cyan-400"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="mt-3 font-mono text-xs text-white/50">
              {Math.round(progress)}%
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}