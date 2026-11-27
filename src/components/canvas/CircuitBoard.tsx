import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import {
  AdditiveBlending,
  CanvasTexture,
  SRGBColorSpace,
  type Group,
} from 'three'
import { BOARD_Y, generateTraces, type Trace } from '@/utils/circuit'

/** Draws a faint grid and fades it to transparent at the edges. */
function createBoardTexture(): CanvasTexture {
  const size = 1024
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  if (ctx) {
    ctx.fillStyle = 'rgba(6, 13, 36, 0.92)'
    ctx.fillRect(0, 0, size, size)

    const cells = 32
    const step = size / cells
    for (let i = 0; i <= cells; i++) {
      const major = i % 4 === 0
      ctx.lineWidth = major ? 1.5 : 0.6
      ctx.strokeStyle = major
        ? 'rgba(47, 107, 255, 0.35)'
        : 'rgba(34, 211, 238, 0.12)'
      ctx.beginPath()
      ctx.moveTo(i * step, 0)
      ctx.lineTo(i * step, size)
      ctx.moveTo(0, i * step)
      ctx.lineTo(size, i * step)
      ctx.stroke()
    }

    ctx.globalCompositeOperation = 'destination-in'
    const mask = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.12,
      size / 2,
      size / 2,
      size / 2,
    )
    mask.addColorStop(0, 'rgba(0,0,0,1)')
    mask.addColorStop(0.6, 'rgba(0,0,0,0.85)')
    mask.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = mask
    ctx.fillRect(0, 0, size, size)
  }

  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

interface PulseProps {
  trace: Trace
  speed: number
  offset: number
}

/** A glowing dot that travels along a trace, like a signal. */
function Pulse({ trace, speed, offset }: PulseProps) {
  const ref = useRef<Group>(null)

  const cumulative = useMemo(() => {
    const out = [0]
    for (let i = 1; i < trace.points.length; i++) {
      const a = trace.points[i - 1]
      const b = trace.points[i]
      out.push(out[i - 1] + Math.hypot(b[0] - a[0], b[2] - a[2]))
    }
    return out
  }, [trace])

  const total = cumulative[cumulative.length - 1]

  useFrame((state) => {
    const group = ref.current
    if (!group) return

    const cycle = total + 1.2
    const d = (state.clock.elapsedTime * speed + offset) % cycle

    if (d > total) {
      group.visible = false
      return
    }
    group.visible = true

    let i = 1
    while (i < cumulative.length - 1 && cumulative[i] < d) i++

    const a = trace.points[i - 1]
    const b = trace.points[i]
    const segment = cumulative[i] - cumulative[i - 1]
    const t = segment === 0 ? 0 : (d - cumulative[i - 1]) / segment

    group.position.set(
      a[0] + (b[0] - a[0]) * t,
      a[1] + 0.01,
      a[2] + (b[2] - a[2]) * t,
    )
  })

  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.11, 12, 12]} />
        <meshBasicMaterial
          color={trace.color}
          transparent
          opacity={0.35}
          depthWrite={false}
          blending={AdditiveBlending}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

interface CircuitBoardProps {
  animated: boolean
}

export function CircuitBoard({ animated }: CircuitBoardProps) {
  const traces = useMemo(() => generateTraces(), [])
  const texture = useMemo(() => createBoardTexture(), [])

  const pulseTraces = useMemo(
    () =>
      traces
        .filter((_, i) => i % 3 === 0)
        .map((trace, i) =>
          i % 2 === 0
            ? trace
            : { ...trace, points: [...trace.points].reverse() },
        ),
    [traces],
  )

  useEffect(() => () => texture.dispose(), [texture])

  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position-y={BOARD_Y}>
        <planeGeometry args={[11, 11]} />
        <meshBasicMaterial
          map={texture}
          transparent
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {traces.map((trace) => (
        <Line
          key={trace.id}
          points={trace.points}
          color={trace.color}
          lineWidth={1.4}
          transparent
          opacity={0.6}
        />
      ))}

      {traces.map((trace) => (
        <mesh
          key={`${trace.id}-pad`}
          position={trace.points[trace.points.length - 1]}
          rotation-x={-Math.PI / 2}
        >
          <ringGeometry args={[0.035, 0.065, 20]} />
          <meshBasicMaterial color={trace.color} toneMapped={false} />
        </mesh>
      ))}

      {animated
        ? pulseTraces.map((trace, i) => (
            <Pulse
              key={`${trace.id}-pulse`}
              trace={trace}
              speed={0.7 + (i % 4) * 0.25}
              offset={i * 0.9}
            />
          ))
        : null}
    </group>
  )
}