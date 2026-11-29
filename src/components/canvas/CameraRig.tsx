import { useFrame } from '@react-three/fiber'
import { MathUtils } from 'three'
import { pointer } from '@/hooks/usePointer'
import type { Vec3 } from '@/types'

interface CameraRigProps {
  /** Resting camera position. */
  base: Vec3
  /** false disables the pointer-driven drift (prefers-reduced-motion). */
  animated: boolean
  /** Point the camera looks at. Defaults to the scene origin. */
  target?: Vec3
}

const ORIGIN: Vec3 = [0, 0, 0]

/** Gentle camera drift that follows the pointer, always aimed at `target`. */
export function CameraRig({ base, animated, target = ORIGIN }: CameraRigProps) {
  useFrame((state, delta) => {
    const { camera } = state
    const px = animated ? pointer.x : 0
    const py = animated ? pointer.y : 0

    camera.position.x = MathUtils.damp(
      camera.position.x,
      base[0] + px * 0.7,
      2.5,
      delta,
    )
    camera.position.y = MathUtils.damp(
      camera.position.y,
      base[1] + py * 0.35,
      2.5,
      delta,
    )
    camera.lookAt(target[0], target[1], target[2])
  })

  return null
}