import { useFrame } from '@react-three/fiber'
import { MathUtils } from 'three'
import { pointer } from '@/hooks/usePointer'
import type { Vec3 } from '@/types'

interface CameraRigProps {
  base: Vec3
  animated: boolean
}

/** Gentle camera drift that follows the pointer. */
export function CameraRig({ base, animated }: CameraRigProps) {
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
    camera.lookAt(0, 0, 0)
  })

  return null
}