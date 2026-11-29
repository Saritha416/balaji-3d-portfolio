import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import {
  MathUtils,
  SRGBColorSpace,
  type Group,
} from 'three'
import { pointer } from '@/hooks/usePointer'

const DEFAULT_SRC = `${import.meta.env.BASE_URL}images/balaji-cutout.png`

interface PortraitPanelProps {
  animated: boolean
  src?: string
  height?: number
  cutout?: boolean
}

export function PortraitPanel({
  animated,
  src = DEFAULT_SRC,
  height = 4.1,
}: PortraitPanelProps) {
  const root = useRef<Group>(null)
  const inner = useRef<Group>(null)

  const photo = useTexture(src, (loaded) => {
    const texture = Array.isArray(loaded) ? loaded[0] : loaded
    texture.colorSpace = SRGBColorSpace
    texture.anisotropy = 8
  })

  const image = photo.image as {
    width: number
    height: number
  }

  const aspect = image.width / image.height
  const portraitWidth = height * aspect

  useFrame((state, delta) => {
    const group = root.current
    const floating = inner.current

    if (!group || !floating) return

    const t = state.clock.elapsedTime

    const px = animated ? pointer.x : 0
    const py = animated ? pointer.y : 0

    // Subtle mouse movement
    group.rotation.y = MathUtils.damp(
      group.rotation.y,
      px * 0.22,
      3,
      delta,
    )

    group.rotation.x = MathUtils.damp(
      group.rotation.x,
      -py * 0.05,
      3,
      delta,
    )

    // Gentle floating animation
    floating.position.y =
      height / 2 +
      (animated ? Math.sin(t * 1.2) * 0.025 : 0)
  })

  return (
    <group ref={root}>
      <group ref={inner} position-y={height / 2}>
        {/* Transparent portrait - no frame or background */}
        <mesh renderOrder={1}>
          <planeGeometry args={[portraitWidth, height]} />

          <meshBasicMaterial
            map={photo}
            transparent
            alphaTest={0.02}
            depthWrite={false}
            toneMapped={false}
            fog={false}
          />
        </mesh>
      </group>
    </group>
  )
}