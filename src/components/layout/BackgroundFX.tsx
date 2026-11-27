const TRACES = [
  { d: 'M0 180 H220 L290 250 H560 L610 300 H900', end: [900, 300] },
  { d: 'M1440 120 H1180 L1120 180 H900 L860 220 H640', end: [640, 220] },
  { d: 'M0 700 H180 L240 640 H520 L570 590 H820', end: [820, 590] },
  { d: 'M1440 760 H1250 L1190 700 H980 L930 650 H760', end: [760, 650] },
  { d: 'M320 0 V120 L380 180 V330', end: [380, 330] },
  { d: 'M1100 900 V780 L1050 730 V600', end: [1050, 600] },
] as const

/** Fixed, full-page ambient background: gradients, grid and glowing traces. */
export function BackgroundFX() {
  return (
    <div
      aria-hidden="true"
      className="cosmos-bg pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="grid-lines absolute inset-0" />

      <svg
        className="absolute inset-0 h-full w-full opacity-70"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {TRACES.map((trace, i) => (
          <g key={i}>
            <path
              d={trace.d}
              stroke="rgba(47, 107, 255, 0.2)"
              strokeWidth="1.2"
            />
            <path
              d={trace.d}
              pathLength={1000}
              stroke="#22d3ee"
              strokeWidth="1.6"
              strokeLinecap="round"
              className="trace-flow"
              style={{
                animationDelay: `${i * -1.3}s`,
                animationDuration: `${7 + i}s`,
              }}
            />
            <circle
              cx={trace.end[0]}
              cy={trace.end[1]}
              r="3.5"
              fill="#050b1f"
              stroke="rgba(34, 211, 238, 0.6)"
              strokeWidth="1.2"
            />
          </g>
        ))}
      </svg>

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(2,4,10,0.7)_100%)]" />
    </div>
  )
}