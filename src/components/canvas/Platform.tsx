import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  AdditiveBlending,
  CanvasTexture,
  Color,
  Object3D,
  SRGBColorSpace,
  type Group,
  type InstancedMesh,
  type Mesh,
  type MeshBasicMaterial,
} from 'three'
import { BOARD_Y } from '@/utils/circuit'

export const PLATFORM_RADIUS = 1.75
export const PLATFORM_TOP_Y = BOARD_Y + 0.14

const INLAY_RADIUS = 1.62
const LED_COUNT = 24

/* ------------------------------ Textures ------------------------------ */

function makeCanvas(w: number, h: number) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  return { canvas, ctx: canvas.getContext('2d') }
}

function finish(canvas: HTMLCanvasElement): CanvasTexture {
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}

/** Top face of the platform: concentric rings, tick marks and spokes. */
function createInlayTexture(): CanvasTexture {
  const size = 1024
  const c = size / 2
  const { canvas, ctx } = makeCanvas(size, size)

  if (ctx) {
    const base = ctx.createRadialGradient(c, c, 0, c, c, c)
    base.addColorStop(0, 'rgba(10, 26, 64, 1)')
    base.addColorStop(1, 'rgba(5, 10, 28, 1)')
    ctx.fillStyle = base
    ctx.fillRect(0, 0, size, size)

    // Concentric rings
    const rings: Array<[number, string, number]> = [
      [0.97, 'rgba(34, 211, 238, 0.85)', 4],
      [0.84, 'rgba(47, 107, 255, 0.7)', 2.5],
      [0.68, 'rgba(34, 211, 238, 0.5)', 2],
      [0.4, 'rgba(139, 92, 246, 0.7)', 3],
    ]

    rings.forEach(([radius, color, width]) => {
      ctx.strokeStyle = color
      ctx.lineWidth = width
      ctx.beginPath()
      ctx.arc(c, c, radius * c, 0, Math.PI * 2)
      ctx.stroke()
    })

    // Tick marks between the two outer rings
    ctx.strokeStyle = 'rgba(103, 232, 249, 0.6)'

    for (let i = 0; i < 120; i++) {
      const angle = (i / 120) * Math.PI * 2
      const long = i % 5 === 0
      const inner = (long ? 0.86 : 0.9) * c
      const outer = 0.95 * c

      ctx.lineWidth = long ? 3 : 1.5
      ctx.beginPath()
      ctx.moveTo(
        c + Math.cos(angle) * inner,
        c + Math.sin(angle) * inner,
      )
      ctx.lineTo(
        c + Math.cos(angle) * outer,
        c + Math.sin(angle) * outer,
      )
      ctx.stroke()
    }

    // Spokes between the middle rings
    ctx.strokeStyle = 'rgba(47, 107, 255, 0.45)'
    ctx.lineWidth = 2

    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2 + Math.PI / 8
      ctx.beginPath()
      ctx.moveTo(
        c + Math.cos(angle) * 0.4 * c,
        c + Math.sin(angle) * 0.4 * c,
      )
      ctx.lineTo(
        c + Math.cos(angle) * 0.68 * c,
        c + Math.sin(angle) * 0.68 * c,
      )
      ctx.stroke()
    }

    // Violet arc segments
    ctx.strokeStyle = 'rgba(139, 92, 246, 0.9)'
    ctx.lineWidth = 7
    ctx.lineCap = 'round'

    ;[0.2, 1.4, 2.7, 4.1, 5.3].forEach((start) => {
      ctx.beginPath()
      ctx.arc(c, c, 0.76 * c, start, start + 0.45)
      ctx.stroke()
    })

    // Centre glow
    const centre = ctx.createRadialGradient(c, c, 0, c, c, 0.4 * c)
    centre.addColorStop(0, 'rgba(34, 211, 238, 0.22)')
    centre.addColorStop(1, 'rgba(34, 211, 238, 0)')
    ctx.fillStyle = centre
    ctx.fillRect(0, 0, size, size)
  }

  return finish(canvas)
}

/** Radial gradient used for the floor glow and contact shadow. */
function createRadialTexture(
  stops: Array<[number, string]>,
): CanvasTexture {
  const size = 256
  const { canvas, ctx } = makeCanvas(size, size)

  if (ctx) {
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    )

    stops.forEach(([offset, color]) => {
      gradient.addColorStop(offset, color)
    })

    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, size, size)
  }

  return finish(canvas)
}

/* ----------------------------- Component ------------------------------ */

interface PlatformProps {
  /** false freezes the spin, pulses and LED chase (prefers-reduced-motion). */
  animated: boolean
}

export function Platform({ animated }: PlatformProps) {
  const spin = useRef<Group>(null)
  const leds = useRef<InstancedMesh>(null)
  const pulseA = useRef<Mesh>(null)
  const pulseB = useRef<Mesh>(null)

  const inlay = useMemo(() => createInlayTexture(), [])

  const floorGlow = useMemo(
    () =>
      createRadialTexture([
        [0, 'rgba(34, 211, 238, 0.5)'],
        [0.35, 'rgba(47, 107, 255, 0.22)'],
        [0.7, 'rgba(139, 92, 246, 0.08)'],
        [1, 'rgba(0, 0, 0, 0)'],
      ]),
    [],
  )

  const shadow = useMemo(
    () =>
      createRadialTexture([
        [0, 'rgba(0, 0, 0, 0.8)'],
        [0.5, 'rgba(0, 0, 0, 0.4)'],
        [1, 'rgba(0, 0, 0, 0)'],
      ]),
    [],
  )

  useEffect(() => () => inlay.dispose(), [inlay])
  useEffect(() => () => floorGlow.dispose(), [floorGlow])
  useEffect(() => () => shadow.dispose(), [shadow])

  const dummy = useMemo(() => new Object3D(), [])
  const ledColor = useMemo(() => new Color(), [])
  const dim = useMemo(() => new Color('#0e2a5c'), [])
  const bright = useMemo(() => new Color('#67e8f9'), [])

  // Place the LEDs once, around the metal rim.
  useLayoutEffect(() => {
    const mesh = leds.current
    if (!mesh) return

    for (let i = 0; i < LED_COUNT; i++) {
      const angle = (i / LED_COUNT) * Math.PI * 2
      const radius = (INLAY_RADIUS + PLATFORM_RADIUS) / 2

      dummy.position.set(
        Math.cos(angle) * radius,
        PLATFORM_TOP_Y + 0.012,
        Math.sin(angle) * radius,
      )

      dummy.rotation.set(0, -(angle + Math.PI / 2), 0)
      dummy.updateMatrix()

      mesh.setMatrixAt(i, dummy.matrix)
      mesh.setColorAt(i, dim)
    }

    mesh.instanceMatrix.needsUpdate = true

    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true
    }
  }, [dummy, dim])

  useFrame((state, delta) => {
    const t = animated ? state.clock.elapsedTime : 0

    if (spin.current && animated) {
      spin.current.rotation.y += delta * 0.22
    }

    // Chasing highlight around the LED ring
    const mesh = leds.current

    if (mesh && animated) {
      for (let i = 0; i < LED_COUNT; i++) {
        const phase = (((t * 1.1 - i / LED_COUNT) % 1) + 1) % 1
        const level = Math.pow(1 - phase, 3)

        ledColor.copy(dim).lerp(bright, level)
        mesh.setColorAt(i, ledColor)
      }

      if (mesh.instanceColor) {
        mesh.instanceColor.needsUpdate = true
      }
    }

    // Two expanding pulse rings
    ;[pulseA.current, pulseB.current].forEach((ring, index) => {
      if (!ring) return

      const phase = animated ? (t * 0.35 + index * 0.5) % 1 : 1
      const scale = 1 + phase * 0.9

      ring.scale.set(scale, scale, 1)

      ;(ring.material as MeshBasicMaterial).opacity = animated
        ? (1 - phase) * 0.55
        : 0
    })
  })

  return (
    <group>
      {/* Glow spilling onto the circuit board */}
      <mesh
        rotation-x={-Math.PI / 2}
        position-y={BOARD_Y + 0.006}
        renderOrder={0}
      >
        <planeGeometry args={[7.2, 7.2]} />

        <meshBasicMaterial
          map={floorGlow}
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
          toneMapped={false}
          fog={false}
        />
      </mesh>

      {/* Platform body */}
      <mesh position-y={BOARD_Y + 0.07}>
        <cylinderGeometry
          args={[PLATFORM_RADIUS, PLATFORM_RADIUS * 1.05, 0.14, 72]}
        />

        <meshStandardMaterial
          color="#0a1330"
          metalness={0.9}
          roughness={0.3}
          envMapIntensity={1.2}
        />
      </mesh>

      {/* Rotating inlay */}
      <group ref={spin} position-y={PLATFORM_TOP_Y + 0.003}>
        <mesh rotation-x={-Math.PI / 2}>
          <circleGeometry args={[INLAY_RADIUS, 96]} />
          <meshBasicMaterial map={inlay} toneMapped={false} />
        </mesh>
      </group>

      {/* Glowing rim */}
      <mesh rotation-x={Math.PI / 2} position-y={PLATFORM_TOP_Y}>
        <torusGeometry args={[PLATFORM_RADIUS, 0.022, 10, 120]} />
        <meshBasicMaterial color="#22d3ee" toneMapped={false} />
      </mesh>

      <mesh rotation-x={Math.PI / 2} position-y={BOARD_Y + 0.02}>
        <torusGeometry args={[PLATFORM_RADIUS * 1.06, 0.014, 8, 120]} />

        <meshBasicMaterial
          color="#8b5cf6"
          transparent
          opacity={0.7}
          toneMapped={false}
        />
      </mesh>

      {/* LED chase */}
      <instancedMesh
        ref={leds}
        args={[undefined, undefined, LED_COUNT]}
        frustumCulled={false}
      >
        <boxGeometry args={[0.11, 0.016, 0.038]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>

      {/* Expanding pulse rings */}
      {[pulseA, pulseB].map((ref, index) => (
        <mesh
          key={index}
          ref={ref}
          rotation-x={-Math.PI / 2}
          position-y={PLATFORM_TOP_Y + 0.004}
          renderOrder={0}
        >
          <ringGeometry
            args={[PLATFORM_RADIUS, PLATFORM_RADIUS + 0.03, 96]}
          />

          <meshBasicMaterial
            color="#22d3ee"
            transparent
            opacity={0}
            depthWrite={false}
            blending={AdditiveBlending}
            toneMapped={false}
            fog={false}
          />
        </mesh>
      ))}

      {/* Soft contact shadow under the portrait */}
      <mesh
        rotation-x={-Math.PI / 2}
        position={[0, PLATFORM_TOP_Y + 0.006, -0.05]}
        scale={[1, 0.35, 1]}
        renderOrder={1}
      >
        <planeGeometry args={[3.6, 3.6]} />

        <meshBasicMaterial
          map={shadow}
          transparent
          depthWrite={false}
          toneMapped={false}
          fog={false}
        />
      </mesh>
    </group>
  )
}