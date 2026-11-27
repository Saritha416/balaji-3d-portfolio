/**
 * Standard textbook propagation formulas used by the interactive demo.
 *
 * IMPORTANT: every number in ASSUMPTIONS is an illustrative value chosen for
 * this demo. They are NOT parameters or results from the MATLAB project.
 * Edit them here if you want the demo to mirror your real MATLAB settings.
 */

export type ModelId = 'fspl' | 'two-ray' | 'log-distance'

export const SPEED_OF_LIGHT = 299_792_458

export const ASSUMPTIONS = {
  frequencyHz: 900e6,
  frequencyLabel: '900 MHz',
  txPowerDbm: 20,
  antennaGainDbi: 0,
  txHeightM: 30,
  rxHeightM: 1.5,
  referenceDistanceM: 1,
  defaultExponent: 3,
} as const

export const DISTANCE_RANGE = { min: 10, max: 5000 } as const
export const POWER_RANGE = { min: -150, max: -20 } as const
export const EXPONENT_RANGE = { min: 2, max: 3.5, step: 0.1 } as const

/** The distance slider is logarithmic: 0..SLIDER_MAX maps to min..max metres. */
export const SLIDER_MAX = 1000

/** Range used only for the decorative signal-strength meter. */
const METER_FLOOR_DBM = -130
const METER_CEIL_DBM = -30

export interface CurvePoint {
  distance: number
  power: number
}

export interface PropagationModel {
  id: ModelId
  name: string
  shortName: string
  color: string
  formula: string
  variables: string
  description: string
  loss: (distanceM: number, exponent: number) => number
}

/* ------------------------------ Formulas ------------------------------ */

/** FSPL(dB) = 20log10(d) + 20log10(f) + 20log10(4π/c). */
export function freeSpaceLoss(distanceM: number): number {
  return (
    20 * Math.log10(distanceM) +
    20 * Math.log10(ASSUMPTIONS.frequencyHz) +
    20 * Math.log10((4 * Math.PI) / SPEED_OF_LIGHT)
  )
}

/** Distance beyond which the two-ray model takes over from free space. */
export function criticalDistance(): number {
  const wavelength = SPEED_OF_LIGHT / ASSUMPTIONS.frequencyHz
  return (
    (4 * Math.PI * ASSUMPTIONS.txHeightM * ASSUMPTIONS.rxHeightM) / wavelength
  )
}

/** Two-ray ground reflection with unity gains; free space below dc. */
export function twoRayLoss(distanceM: number): number {
  if (distanceM <= criticalDistance()) return freeSpaceLoss(distanceM)
  return (
    40 * Math.log10(distanceM) -
    20 * Math.log10(ASSUMPTIONS.txHeightM * ASSUMPTIONS.rxHeightM)
  )
}

/** PL(d) = PL(d0) + 10·n·log10(d/d0), with PL(d0) taken from free space. */
export function logDistanceLoss(distanceM: number, exponent: number): number {
  const d0 = ASSUMPTIONS.referenceDistanceM
  return freeSpaceLoss(d0) + 10 * exponent * Math.log10(distanceM / d0)
}

export function receivedPower(lossDb: number): number {
  return ASSUMPTIONS.txPowerDbm + 2 * ASSUMPTIONS.antennaGainDbi - lossDb
}

export const MODELS: readonly PropagationModel[] = [
  {
    id: 'fspl',
    name: 'Free Space Path Loss',
    shortName: 'FSPL',
    color: '#22d3ee',
    formula: 'PL(dB) = 20·log10(d) + 20·log10(f) − 147.55',
    variables: 'd in metres, f in hertz.',
    description:
      'Ideal line-of-sight propagation with no obstructions or reflections. Loss grows by 20 dB for every tenfold increase in distance.',
    loss: (distance) => freeSpaceLoss(distance),
  },
  {
    id: 'two-ray',
    name: 'Two-Ray Ground Reflection',
    shortName: 'Two-Ray',
    color: '#2f6bff',
    formula: 'PL(dB) = 40·log10(d) − 20·log10(ht·hr)',
    variables: 'Valid for d > dc. ht, hr = antenna heights in metres.',
    description:
      'Combines a direct path with a ground-reflected path. Beyond the critical distance, loss grows by 40 dB for every tenfold increase in distance.',
    loss: (distance) => twoRayLoss(distance),
  },
  {
    id: 'log-distance',
    name: 'Log-Distance Path Loss',
    shortName: 'Log-Distance',
    color: '#8b5cf6',
    formula: 'PL(dB) = PL(d0) + 10·n·log10(d / d0)',
    variables: 'd0 = reference distance, n = path-loss exponent.',
    description:
      'Generalizes free-space loss with an exponent n that depends on the environment. Loss grows by 10·n dB for every tenfold increase in distance.',
    loss: (distance, exponent) => logDistanceLoss(distance, exponent),
  },
]

/* ------------------------------ Helpers ------------------------------- */

export function fractionToDistance(fraction: number): number {
  const { min, max } = DISTANCE_RANGE
  return min * Math.pow(max / min, fraction)
}

export function distanceToFraction(distanceM: number): number {
  const { min, max } = DISTANCE_RANGE
  return Math.log(distanceM / min) / Math.log(max / min)
}

export function sliderToDistance(position: number): number {
  return fractionToDistance(position / SLIDER_MAX)
}

export function formatDistance(distanceM: number): string {
  return distanceM >= 1000
    ? `${(distanceM / 1000).toFixed(2)} km`
    : `${Math.round(distanceM)} m`
}

export function buildCurve(
  model: PropagationModel,
  exponent: number,
  samples = 160,
): CurvePoint[] {
  const points: CurvePoint[] = []
  for (let i = 0; i <= samples; i++) {
    const distance = fractionToDistance(i / samples)
    points.push({
      distance,
      power: receivedPower(model.loss(distance, exponent)),
    })
  }
  return points
}

/** 0..1 relative strength for the meter. Not a link-quality guarantee. */
export function signalLevel(powerDbm: number): number {
  const raw = (powerDbm - METER_FLOOR_DBM) / (METER_CEIL_DBM - METER_FLOOR_DBM)
  return Math.min(1, Math.max(0, raw))
}