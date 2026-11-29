import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Edges } from '@react-three/drei'
import { MathUtils, type Group } from 'three'

type Kind = 'chip' | 'bga' | 'cap'
type Accent = 'cyan' | 'blue' | 'violet'

const ACCENT: Record<Accent, string> = {
  cyan: '#22d3ee',
  blue: '#2f6bff',
  violet: '#8b5cf6',
}

interface OrbitItem {
  id: string
  kind: Kind
  accent: Accent
  /** Orbit radius around the platform centre. */
  radius: number
  /** Height above the board. */
  height: number
  /** Radians per second. Negative orbits the other way. */
  speed: number
  /** Starting angle in radians. */
  phase: number
  /** Overall scale of the component. */
  size: number
  /** Yaw spin speed in radians per second. */
  spin: number
}

/** Height band where the portrait's head and shoulders are. */
const PORTRAIT_BAND: readonly [number, number] = [1.0, 4.2]
/** Horizontal distance over which a chip fades out in front of the portrait. */
const CLEAR_ZONE: readonly [number, number] = [1.7, 2.7]

/**
 * Ordered so that a smaller `count` still looks balanced: the first few
 * entries already spread across heights and sides.
 */
const ITEMS: readonly OrbitItem[] = [
  { id: 'a', kind: 'chip', accent: 'cyan', radius: 3.3, height: 0.55, speed: 0.22, phase: 0.4, size: 0.3, spin: 0.5 },
  { id: 'b', kind: 'bga', accent: 'violet', radius: 4.0, height: 2.2, speed: -0.16, phase: 2.2, size: 0.26, spin: -0.4 },
  { id: 'c', kind: 'cap', accent: 'blue', radius: 3.7, height: 1.5, speed: 0.19, phase: 4.1, size: 0.2, spin: 0.7 },
  { id: 'd', kind: 'chip', accent: 'cyan', radius: 3.0, height: 4.5, speed: -0.25, phase: 5.3, size: 0.28, spin: -0.6 },
  { id: 'e', kind: 'bga', accent: 'blue', radius: 3.6, height: 0.95, speed: -0.2, phase: 1.3, size: 0.24, spin: 0.45 },
  { id: 'f', kind: 'chip', accent: 'violet', radius: 4.3, height: 3.3, speed: 0.13, phase: 3.4, size: 0.34, spin: 0.35 },
  { id: 'g', kind: 'cap', accent: 'cyan', radius: 3.2, height: 4.1, speed: 0.3, phase: 0.9, size: 0.18, spin: -0.8 },
  { id: 'h', kind: 'chip', accent: 'blue', radius: 4.6, height: 1.8, speed: -0.11, phase: 5.9, size: 0.22, spin: 0.55 },
]

function positionAt(item: OrbitItem, angle: number): [number, number, number] {
  return [
    Math.cos(angle) * item.radius,
    item.height,
    Math.sin(angle) * item.radius,
  ]
}

/* ------------------------------- Parts -------------------------------- */

const bodyMaterial = {
  color: '#0b1430',
  metalness: 0.85,
  roughness: 0.3,
  envMapIntensity: 1.2,
} as const

const metalMaterial = {
  color: '#9fb4e8',
  metalness: 1,
  roughness: 0.25,
} as const

function Chip({ color }: { color: string }) {
  return (
    <>
      <mesh>
        <boxGeometry args={[1, 0.16, 1]} />
        <meshStandardMaterial {...bodyMaterial} />
        <Edges threshold={15} color={color} />
      </mesh>
      <mesh position-y={0.095}>
        <boxGeometry args={[0.56, 0.04, 0.56]} />
        <meshStandardMaterial
          color="#06223a"
          emissive={color}
          emissiveIntensity={1.4}
        />
      </mesh>
      {/* Leads on all four sides, drawn as two crossed strips */}
      <mesh position-y={-0.03}>
        <boxGeometry args={[1.26, 0.04, 0.8]} />
        <meshStandardMaterial {...metalMaterial} />
      </mesh>
      <mesh position-y={-0.03}>
        <boxGeometry args={[0.8, 0.04, 1.26]} />
        <meshStandardMaterial {...metalMaterial} />
      </mesh>
    </>
  )
}

function Bga({ color }: { color: string }) {
  return (
    <>
      <mesh>
        <boxGeometry args={[1.1, 0.07, 1.1]} />
        <meshStandardMaterial {...bodyMaterial} />
        <Edges threshold={15} color={color} />
      </mesh>
      <mesh position-y={0.055}>
        <boxGeometry args={[0.7, 0.04, 0.7]} />
        <meshStandardMaterial
          color="#06223a"
          emissive={color}
          emissiveIntensity={1.2}
        />
      </mesh>
    </>
  )
}

function Capacitor({ color }: { color: string }) {
  return (
    <group rotation-z={Math.PI / 2}>
      <mesh>
        <cylinderGeometry args={[0.34, 0.34, 0.7, 20]} />
        <meshStandardMaterial {...bodyMaterial} />
      </mesh>
      <mesh position-y={0.2}>
        <cylinderGeometry args={[0.352, 0.352, 0.08, 20]} />
        <meshStandardMaterial
          color="#06223a"
          emissive={color}
          emissiveIntensity={1.5}
        />
      </mesh>
      <mesh position-y={0.4}>
        <cylinderGeometry args={[0.2, 0.2, 0.1, 16]} />
        <meshStandardMaterial {...metalMaterial} />
      </mesh>
      <mesh position-y={-0.4}>
        <cylinderGeometry args={[0.2, 0.2, 0.1, 16]} />
        <meshStandardMaterial {...metalMaterial} />
      </mesh>
    </group>
  )
}

/* ----------------------------- Orbit item ------------------------------ */

interface FloatingItemProps {
  item: OrbitItem
  animated: boolean
}

function FloatingItem({ item, animated }: FloatingItemProps) {
  const ref = useRef<Group>(null)
  const color = ACCENT[item.accent]
  const inBand =
    item.height >= PORTRAIT_BAND[0] && item.height <= PORTRAIT_BAND[1]

  const initial = useMemo(
    () => positionAt(item, item.phase),
    [item],
  )

  useFrame((state) => {
    const group = ref.current
    if (!group) return

    const t = animated ? state.clock.elapsedTime : 0
    const angle = item.phase + t * item.speed
    const [x, baseY, z] = positionAt(item, angle)

    group.position.set(
      x,
      baseY + Math.sin(t * 0.9 + item.phase * 2) * 0.12,
      z,
    )
    group.rotation.set(
      Math.sin(t * 0.6 + item.phase) * 0.35,
      t * item.spin + item.phase,
      Math.cos(t * 0.5 + item.phase) * 0.25,
    )

    // Chips at head height shrink away while they pass in front of the
    // portrait, so they never cover the face.
    let visibility = 1
    if (inBand && z > 0) {
      visibility = MathUtils.smoothstep(
        Math.abs(x),
        CLEAR_ZONE[0],
        CLEAR_ZONE[1],
      )
    }
    group.visible = visibility > 0.02
    group.scale.setScalar(item.size * visibility)
  })

  return (
    <group ref={ref} position={initial} scale={item.size}>
      {item.kind === 'chip' ? <Chip color={color} /> : null}
      {item.kind === 'bga' ? <Bga color={color} /> : null}
      {item.kind === 'cap' ? <Capacitor color={color} /> : null}
    </group>
  )
}

/* ----------------------------- Component ------------------------------- */

interface FloatingChipsProps {
  /** false freezes the orbit and tumble (prefers-reduced-motion). */
  animated: boolean
  /** How many components to show. Use fewer on small screens. */
  count?: number
}

/**
 * Small electronic components orbiting the portrait. They use shared
 * materials settings and no lights of their own, so the cost stays low.
 */
export function FloatingChips({
  animated,
  count = ITEMS.length,
}: FloatingChipsProps) {
  const items = ITEMS.slice(0, Math.max(0, Math.min(count, ITEMS.length)))

  return (
    <group>
      {items.map((item) => (
        <FloatingItem key={item.id} item={item} animated={animated} />
      ))}
    </group>
  )
}