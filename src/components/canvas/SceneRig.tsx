import { useRef, type ReactNode } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MathUtils, type Group } from 'three'
import { pointer } from '@/hooks/usePointer'

interface SceneRigProps {
  animated: boolean
  /** Content that slowly spins (circuit board, rings, sparkles). */
  children: ReactNode
  /**
   * Content that stays put while `children` spins (platform, portrait,
   * orbiting chips). It still gets the same scale, offset and pointer tilt.
   */
  fixed?: ReactNode
  /** Idle spin of `children`, in radians per second. */
  spinSpeed?: number
  /** Starting yaw of `children`, in radians. */
  yaw?: number
  /** Desktop horizontal shift, as a fraction of the viewport width. */
  desktopOffset?: number
  /** Extra scale below the desktop breakpoint, for taller compositions. */
  compactScale?: number
}

/**
 * Handles responsive placement, intro scale, idle spin and pointer tilt.
 * Tweak the layout numbers below if you want the scene bigger, smaller or moved.
 */
export function SceneRig({
  animated,
  children,
  fixed,
  spinSpeed = 0.08,
  yaw = 0.6,
  desktopOffset = 0.2,
  compactScale = 1,
}: SceneRigProps) {
  const outer = useRef<Group>(null)
  const spin = useRef<Group>(null)
  const intro = useRef(0)

  const size = useThree((state) => state.size)
  const viewport = useThree((state) => state.viewport)

  const isDesktop = size.width >= 1024
  const baseScale = isDesktop
    ? 1
    : MathUtils.clamp(size.width / 470, 0.68, 1) * compactScale
  const offsetX = isDesktop ? viewport.width * desktopOffset : 0

  useFrame((_state, delta) => {
    intro.current = MathUtils.damp(intro.current, 1, 2.2, delta)

    const outerGroup = outer.current
    const spinGroup = spin.current

    if (outerGroup) {
      outerGroup.scale.setScalar(baseScale * (0.78 + 0.22 * intro.current))
      const tiltX = animated ? -pointer.y * 0.1 : 0
      const tiltZ = animated ? pointer.x * 0.08 : 0
      outerGroup.rotation.x = MathUtils.damp(outerGroup.rotation.x, tiltX, 3, delta)
      outerGroup.rotation.z = MathUtils.damp(outerGroup.rotation.z, tiltZ, 3, delta)
    }

    if (spinGroup && animated) spinGroup.rotation.y += delta * spinSpeed
  })

  return (
    <group ref={outer} position={[offsetX, 0, 0]}>
      <group ref={spin} rotation-y={yaw}>
        {children}
      </group>
      {fixed ? <group>{fixed}</group> : null}
    </group>
  )
}