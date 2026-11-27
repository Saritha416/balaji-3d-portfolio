import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'

interface HoloRingProps {
  radius: number
  color: string
  speed: number
  animated: boolean
  y?: number
  tilt?: [number, number, number]
  arc?: number
  opacity?: number
}

/** A rotating arc that hovers around the chip like a holographic scanner. */
export function HoloRing({
  radius,
  color,
  speed,
  animated,
  y = 0.05,
  tilt = [Math.PI / 2, 0, 0],
  arc = Math.PI * 1.4,
  opacity = 0.7,
}: HoloRingProps) {
  const spin = useRef<Group>(null)

  useFrame((_state, delta) => {
    if (animated && spin.current) spin.current.rotation.z += delta * speed
  })

  return (
    <group position-y={y} rotation={tilt}>
      <group ref={spin}>
        <mesh>
          <torusGeometry args={[radius, 0.007, 8, 160, arc]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={opacity}
            toneMapped={false}
          />
        </mesh>
      </group>
    </group>
  )
}