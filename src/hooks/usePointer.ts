import { useEffect } from 'react'

/** Normalised pointer position (-1 to 1), read by the 3D scene every frame. */
export const pointer = { x: 0, y: 0 }

export function usePointerTracking(enabled = true): void {
  useEffect(() => {
    if (!enabled) return

    const onMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.y = -((event.clientY / window.innerHeight) * 2 - 1)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [enabled])
}
