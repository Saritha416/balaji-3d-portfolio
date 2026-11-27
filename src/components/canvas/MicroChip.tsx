import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Edges, Float } from '@react-three/drei'
import type { MeshStandardMaterial } from 'three'
import { CHIP_SIZE, pinOffsets } from '@/utils/circuit'

const SIDE_ANGLES = [0, 1, 2, 3].map((i) => (i * Math.PI) / 2)

interface MicroChipProps {
  animated: boolean
}

export function MicroChip({ animated }: MicroChipProps) {
  const dieMaterial = useRef<MeshStandardMaterial>(null)
  const offsets = useMemo(() => pinOffsets(), [])

  useFrame((state) => {
    if (!animated || !dieMaterial.current) return
    dieMaterial.current.emissiveIntensity =
      1.3 + Math.sin(state.clock.elapsedTime * 2) * 0.55
  })

  return (
    <Float
      speed={animated ? 1.6 : 0}
      rotationIntensity={0}
      floatIntensity={0.5}
      floatingRange={[0.02, 0.1]}
    >
      <group position-y={-0.06}>
        {/* Package body */}
        <mesh>
          <boxGeometry args={[CHIP_SIZE, 0.26, CHIP_SIZE]} />
          <meshStandardMaterial
            color="#0b1430"
            metalness={0.85}
            roughness={0.28}
            envMapIntensity={1.2}
          />
          <Edges threshold={15} color="#2f6bff" />
        </mesh>

        {/* Heat spreader */}
        <mesh position-y={0.155}>
          <boxGeometry args={[1.8, 0.05, 1.8]} />
          <meshStandardMaterial
            color="#121c3f"
            metalness={0.9}
            roughness={0.18}
            envMapIntensity={1.4}
          />
          <Edges threshold={15} color="#22d3ee" />
        </mesh>

        {/* Inlay frame */}
        <mesh position-y={0.186}>
          <boxGeometry args={[1.45, 0.012, 1.45]} />
          <meshStandardMaterial
            color="#0a1330"
            emissive="#2f6bff"
            emissiveIntensity={0.6}
          />
          <Edges threshold={15} color="#2f6bff" />
        </mesh>

        {/* Glowing die */}
        <mesh position-y={0.2}>
          <boxGeometry args={[0.95, 0.06, 0.95]} />
          <meshStandardMaterial
            ref={dieMaterial}
            color="#06223a"
            emissive="#22d3ee"
            emissiveIntensity={1.4}
            metalness={0.4}
            roughness={0.3}
          />
          <Edges threshold={15} color="#a5f3fc" />
        </mesh>

        {/* Pin-1 marker */}
        <mesh position={[-0.82, 0.19, -0.82]}>
          <cylinderGeometry args={[0.05, 0.05, 0.02, 20]} />
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#8b5cf6"
            emissiveIntensity={1.5}
          />
        </mesh>

        {/* Pins */}
        {SIDE_ANGLES.map((angle) => (
          <group key={angle} rotation-y={angle}>
            {offsets.map((x) => (
              <mesh
                key={x}
                position={[x, -0.07, -(CHIP_SIZE / 2 + 0.1)]}
              >
                <boxGeometry args={[0.09, 0.035, 0.2]} />
                <meshStandardMaterial
                  color="#9fb4e8"
                  metalness={1}
                  roughness={0.25}
                />
              </mesh>
            ))}
          </group>
        ))}

        <pointLight
          position={[0, 0.7, 0]}
          intensity={6}
          distance={5}
          color="#22d3ee"
        />
      </group>
    </Float>
  )
}