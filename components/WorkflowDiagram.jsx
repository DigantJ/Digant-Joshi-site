import { workflows } from '@/data/workflows'

const NODE = 56
const INK = '#ededeb'
const SANS = 'Inter,system-ui,sans-serif'

function Icon({ name, color }) {
  const line = { fill: 'none', stroke: color, strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
  switch (name) {
    case 'clock':
      return (
        <g {...line}>
          <circle r="9" />
          <path d="M0 -5V0l4 3" />
        </g>
      )
    case 'db':
      return (
        <g {...line}>
          <ellipse cy="-6" rx="8" ry="3" />
          <path d="M-8 -6V6C-8 10 8 10 8 6V-6M-8 0C-8 4 8 4 8 0" />
        </g>
      )
    case 'code':
      return (
        <text y="5" textAnchor="middle" fontFamily="ui-monospace,Menlo,monospace" fontSize="15" fill={INK}>
          {'</>'}
        </text>
      )
    case 'chat':
      return (
        <g {...line}>
          <path
            d="M-9 -8h18a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-9l-6 5v-5h-3a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3z"
            transform="scale(.9) translate(0,-1)"
          />
        </g>
      )
    case 'ai':
      return (
        <g {...line}>
          <path d="M0 -10L2.5 -2.5L10 0L2.5 2.5L0 10L-2.5 2.5L-10 0L-2.5 -2.5Z" />
        </g>
      )
    case 'bolt':
      return (
        <g {...line}>
          <path d="M3 -11L-6 2H-1L-3 11L6 -3H1Z" />
        </g>
      )
    case 'arrow':
      return (
        <g {...line}>
          <path d="M-8 0H6M1 -6L7 0L1 6" />
        </g>
      )
    case 'mail':
      return (
        <g {...line}>
          <rect x="-10" y="-7" width="20" height="14" rx="2" />
          <path d="M-10 -5L0 3L10 -5" />
        </g>
      )
    case 'pause':
      return (
        <g fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round">
          <path d="M-4 -8V8M4 -8V8" />
        </g>
      )
    default:
      return null
  }
}

/** Draws one n8n-style workflow. `idPrefix` keeps the arrow marker id unique per instance. */
export default function WorkflowDiagram({ diagram, idPrefix, label }) {
  const wf = workflows[diagram]
  const byId = Object.fromEntries(wf.nodes.map((n) => [n.id, n]))
  const markerId = `${idPrefix}-arrow`

  return (
    <svg viewBox={`0 0 ${wf.width} ${wf.height}`} role="img" aria-label={label}>
      <defs>
        <marker id={markerId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0L8 4L0 8Z" fill="#6b6d75" />
        </marker>
      </defs>

      {wf.edges.map(([from, to]) => {
        const a = byId[from]
        const b = byId[to]
        const sx = a.x + NODE
        const sy = a.y + NODE / 2
        const ex = b.x
        const ey = b.y + NODE / 2
        const mx = (sx + ex) / 2
        return (
          <path
            key={`${from}-${to}`}
            d={`M${sx} ${sy}C${mx} ${sy} ${mx} ${ey} ${ex} ${ey}`}
            fill="none"
            stroke="#6b6d75"
            strokeWidth="1.5"
            markerEnd={`url(#${markerId})`}
          />
        )
      })}

      {wf.nodes.map((n) => {
        const cx = n.x + NODE / 2
        const cy = n.y + NODE / 2
        const lines = n.inactive ? [...n.lines, 'inactive'] : n.lines
        return (
          <g key={n.id} opacity={n.inactive ? 0.7 : undefined}>
            <rect
              x={n.x}
              y={n.y}
              width={NODE}
              height={NODE}
              rx="12"
              fill="#26272b"
              stroke={n.accent || '#4a4b52'}
              strokeWidth="1.5"
              strokeDasharray={n.inactive ? '4 3' : undefined}
            />
            <g transform={`translate(${cx},${cy})`}>
              <Icon name={n.icon} color={n.accent || INK} />
            </g>
            {lines.map((text, i) => {
              const isTag = n.inactive && i === lines.length - 1
              return (
                <text
                  key={text + i}
                  x={cx}
                  y={n.y + 74 + i * 13}
                  textAnchor="middle"
                  fontFamily={SANS}
                  fontSize={isTag ? 9 : 11}
                  fill={isTag ? '#9a9a9f' : INK}
                >
                  {text}
                </text>
              )
            })}
          </g>
        )
      })}
    </svg>
  )
}
