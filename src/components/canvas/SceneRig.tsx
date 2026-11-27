import { useRef, type ReactNode } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MathUtils, type Group } from 'three'
import { pointer } from '@/hooks/usePointer'

interface SceneRigProps {
  animated: boolean
  children: ReactNode
}

/**
 * Handles responsive placement, intro scale, idle spin and pointer tilt.
 * Tweak the layout numbers below if you want the chip bigger, smaller or moved.
 */
export function SceneRig({ animated, children }: SceneRigProps) {
  const outer = useRef<Group>(null)
  const spin = useRef<Group>(null)
  const intro = useRef(0)

  const size = useThree((state) => state.size)
  const viewport = useThree((state) => state.viewport)

  const isDesktop = size.width >= 1024
  const baseScale = isDesktop ? 1 : MathUtils.clamp(size.width / 470, 0.68, 1)
  const offsetX = isDesktop ? viewport.width * 0.2 : 0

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

    if (spinGroup && animated) spinGroup.rotation.y += delta * 0.08
  })

  return (
    <group ref={outer} position={[offsetX, 0, 0]}>
      <group ref={spin} rotation-y={0.6}>
        {children}
      </group>
    </group>
  )
}