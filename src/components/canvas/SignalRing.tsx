import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { BufferAttribute } from 'three'

const SEGMENTS = 256

interface SignalRingProps {
  animated: boolean
  radius?: number
  amplitude?: number
  frequency?: number
  speed?: number
  color?: string
  y?: number
}

export function SignalRing({
  animated,
  radius = 2.9,
  amplitude = 0.12,
  frequency = 9,
  speed = 1.4,
  color = '#22d3ee',
  y = 0.1,
}: SignalRingProps) {
  const positionAttribute = useRef<BufferAttribute>(null)

  useFrame((state) => {
    const attribute = positionAttribute.current
    if (!attribute) return

    const positions = attribute.array as Float32Array
    const t = animated ? state.clock.elapsedTime : 0

    for (let i = 0; i < SEGMENTS; i++) {
      const angle = (i / SEGMENTS) * Math.PI * 2
      const r =
        radius + Math.sin(angle * frequency + t * speed) * amplitude

      positions[i * 3] = Math.cos(angle) * r
      positions[i * 3 + 1] =
        y + Math.sin(angle * frequency - t * speed) * amplitude * 0.6
      positions[i * 3 + 2] = Math.sin(angle) * r
    }

    attribute.needsUpdate = true
  })

  return (
    <lineLoop frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          ref={positionAttribute}
          attach="attributes-position"
          args={[new Float32Array(SEGMENTS * 3), 3]}
        />
      </bufferGeometry>
      <lineBasicMaterial
        color={color}
        transparent
        opacity={0.7}
        toneMapped={false}
      />
    </lineLoop>
  )
}