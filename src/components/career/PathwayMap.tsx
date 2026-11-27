interface PathwayMapProps {
  inputs: readonly [string, string]
  output: string
  caption: string
}

const TOP_PINS = [176, 224]
const SIDE_PINS = [204, 220, 236]

/** Two inputs converge on a chip and become one output. Built from the title only. */
export function PathwayMap({ inputs, output, caption }: PathwayMapProps) {
  const [left, right] = inputs

  return (
    <figure>
      <svg
        viewBox="0 0 400 360"
        role="img"
        aria-label={`${left} and ${right} lead to ${output}`}
        className="mx-auto h-auto w-full max-w-md"
        fill="none"
      >
        {/* Input nodes */}
        {[
          { x: 20, label: left },
          { x: 220, label: right },
        ].map((node) => (
          <g key={node.label}>
            <rect
              x={node.x}
              y={20}
              width={160}
              height={44}
              rx={10}
              fill="rgba(10, 19, 48, 0.85)"
              stroke="rgba(34, 211, 238, 0.45)"
            />
            <text
              x={node.x + 80}
              y={42}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={15}
              fill="#e6edff"
              className="font-mono"
            >
              {node.label}
            </text>
          </g>
        ))}

        {/* Traces */}
        {[
          { d: 'M100 64 V100 L200 150 V180', delay: 0 },
          { d: 'M300 64 V100 L200 150 V180', delay: -2.5 },
          { d: 'M200 260 V296', delay: -1.2 },
        ].map((trace) => (
          <g key={trace.d}>
            <path d={trace.d} stroke="rgba(47, 107, 255, 0.35)" strokeWidth={1.6} />
            <path
              d={trace.d}
              pathLength={1000}
              stroke="#22d3ee"
              strokeWidth={2}
              strokeLinecap="round"
              className="trace-flow"
              style={{ animationDelay: `${trace.delay}s` }}
            />
          </g>
        ))}
        <circle cx={200} cy={150} r={4} fill="#050b1f" stroke="#22d3ee" />

        {/* Chip */}
        {TOP_PINS.map((pos) => (
          <g key={pos} fill="#7f9bd6">
            <rect x={pos - 3} y={172} width={6} height={8} rx={1} />
            <rect x={pos - 3} y={260} width={6} height={8} rx={1} />
          </g>
        ))}
        {SIDE_PINS.map((pos) => (
          <g key={pos} fill="#7f9bd6">
            <rect x={152} y={pos - 3} width={8} height={6} rx={1} />
            <rect x={240} y={pos - 3} width={8} height={6} rx={1} />
          </g>
        ))}
        <rect
          x={160}
          y={180}
          width={80}
          height={80}
          rx={10}
          fill="#0a1330"
          stroke="#2f6bff"
          strokeWidth={1.5}
        />
        <circle cx={172} cy={192} r={3} fill="#8b5cf6" />
        <rect
          x={178}
          y={198}
          width={44}
          height={44}
          rx={6}
          fill="rgba(34, 211, 238, 0.1)"
          stroke="#22d3ee"
          className="animate-pulse"
        />

        {/* Output node */}
        <rect
          x={105}
          y={296}
          width={190}
          height={44}
          rx={10}
          fill="rgba(34, 211, 238, 0.08)"
          stroke="#22d3ee"
          strokeOpacity={0.7}
        />
        <text
          x={200}
          y={318}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={15}
          fill="#22d3ee"
          className="font-mono"
        >
          {output}
        </text>
      </svg>

      <figcaption className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
        <span className="mr-2 rounded-md bg-signal-violet/20 px-2 py-0.5 text-signal-violet">
          Concept
        </span>
        {caption}
      </figcaption>
    </figure>
  )
}