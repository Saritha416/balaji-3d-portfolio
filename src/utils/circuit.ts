import type { Vec3 } from '@/types'

export const CHIP_SIZE = 2.2
export const PINS_PER_SIDE = 8
export const PIN_SPAN = 1.7
/** Distance from the chip centre to the tip of a pin. */
export const PIN_TIP = CHIP_SIZE / 2 + 0.2
export const BOARD_Y = -0.25
export const TRACE_Y = BOARD_Y + 0.012

export interface Trace {
  id: string
  points: Vec3[]
  color: string
}

/** Small deterministic RNG so the board looks identical on every load. */
function mulberry32(seed: number): () => number {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function pinOffsets(): number[] {
  return Array.from(
    { length: PINS_PER_SIDE },
    (_, i) => -PIN_SPAN / 2 + (i / (PINS_PER_SIDE - 1)) * PIN_SPAN,
  )
}

/**
 * Builds PCB traces that leave every pin straight, bend at 45 degrees,
 * then run straight again. Outer pins turn first, so traces never cross.
 */
export function generateTraces(seed = 11): Trace[] {
  const rand = mulberry32(seed)
  const offsets = pinOffsets()
  const half = PINS_PER_SIDE / 2
  const traces: Trace[] = []

  for (let side = 0; side < 4; side++) {
    const angle = (side * Math.PI) / 2
    const cos = Math.cos(angle)
    const sin = Math.sin(angle)
    const diag = 0.28 + rand() * 0.22

    offsets.forEach((x, i) => {
      const rank = i < half ? i : PINS_PER_SIDE - 1 - i
      const skip = rand() < 0.1
      const run = 0.25 + rand() * 1.4
      const colorRoll = rand()
      if (skip) return

      const dir = x < 0 ? -1 : 1
      const turn = PIN_TIP + 0.15 + rank * 0.17

      const local: Array<[number, number]> = [
        [x, -PIN_TIP],
        [x, -turn],
        [x + dir * diag, -(turn + diag)],
        [x + dir * diag, -(turn + diag + run)],
      ]

      const points: Vec3[] = local.map(([lx, lz]) => [
        lx * cos + lz * sin,
        TRACE_Y,
        -lx * sin + lz * cos,
      ])

      const color =
        colorRoll < 0.5 ? '#22d3ee' : colorRoll < 0.85 ? '#2f6bff' : '#8b5cf6'

      traces.push({ id: `trace-${side}-${i}`, points, color })
    })
  }

  return traces
}