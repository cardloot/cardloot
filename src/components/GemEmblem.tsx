interface GemEmblemProps {
  className?: string
  detailed?: boolean
}

export default function GemEmblem({ className, detailed = true }: GemEmblemProps) {
  const ticks = detailed
    ? Array.from({ length: 24 }, (_, i) => {
        const angle = (i / 24) * Math.PI * 2
        const x1 = 70 + Math.cos(angle) * 59
        const y1 = 70 + Math.sin(angle) * 59
        const x2 = 70 + Math.cos(angle) * 66
        const y2 = 70 + Math.sin(angle) * 66
        return { x1, y1, x2, y2 }
      })
    : []

  return (
    <svg viewBox="0 0 140 140" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="gem-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#818cf8" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="gem-body" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#bfdbfe" />
          <stop offset="45%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>

      <circle cx="70" cy="70" r="68" fill="url(#gem-halo)" />
      <circle cx="70" cy="70" r="66" fill="none" stroke="#eab308" strokeWidth="2" opacity="0.75" />
      {ticks.map((t, i) => (
        <line
          key={i}
          x1={t.x1}
          y1={t.y1}
          x2={t.x2}
          y2={t.y2}
          stroke="#eab308"
          strokeWidth="1.5"
          opacity="0.5"
        />
      ))}
      <circle cx="70" cy="70" r="53" fill="#1e1b4b" stroke="#eab308" strokeWidth="1" opacity="0.9" />

      <g transform="translate(70, 70)">
        <polygon
          points="-20,-40 20,-40 38,-12 30,28 0,48 -30,28 -38,-12"
          fill="url(#gem-body)"
          stroke="#1e1b4b"
          strokeWidth="3"
        />
        {detailed && (
          <>
            <polygon points="-20,-40 20,-40 0,-8" fill="#e0e7ff" opacity="0.55" />
            <polygon points="20,-40 38,-12 0,-8" fill="#818cf8" opacity="0.35" />
            <polygon points="-20,-40 -38,-12 0,-8" fill="#a5b4fc" opacity="0.4" />
            <polyline
              points="0,-8 30,28 0,48 -30,28 0,-8"
              fill="none"
              stroke="#312e81"
              strokeWidth="1.5"
              opacity="0.5"
            />
            <path d="M -12,-33 L -3,-30 L -7,-17 Z" fill="#ffffff" opacity="0.9" />
          </>
        )}
      </g>
    </svg>
  )
}
