import GemEmblem from './GemEmblem'

interface CardBackProps {
  className?: string
}

const SPARKLE_POSITIONS = [
  [28, 258],
  [212, 258],
  [28, 296],
  [212, 296],
] as const

export default function CardBack({ className }: CardBackProps) {
  return (
    <div className={`relative ${className ?? ''}`} role="img" aria-label="Dos de carte Cardloot">
      <svg viewBox="0 0 240 336" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id="cardback-glow" cx="50%" cy="38%" r="75%">
            <stop offset="0%" stopColor="#4c1d95" />
            <stop offset="55%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </radialGradient>
        </defs>

        <rect x="0" y="0" width="240" height="336" rx="18" fill="#1e1b4b" />
        <rect x="8" y="8" width="224" height="320" rx="13" fill="#eab308" />
        <rect x="13" y="13" width="214" height="310" rx="10" fill="url(#cardback-glow)" />

        {/* Swirl texture */}
        <g opacity="0.15" stroke="#a5b4fc" strokeWidth="3" fill="none">
          <path d="M -20 100 C 60 50, 140 50, 260 120" />
          <path d="M -20 180 C 70 240, 170 240, 260 170" />
          <path d="M -20 260 C 60 220, 150 300, 260 255" />
        </g>

        <path id="cardback-arc" d="M 40 76 A 82 82 0 0 1 200 76" fill="none" />
        <text
          fontSize="22"
          fontWeight="700"
          fill="#fde68a"
          letterSpacing="3"
          fontFamily="'Cinzel', Georgia, serif"
        >
          <textPath href="#cardback-arc" startOffset="50%" textAnchor="middle">
            CARDLOOT
          </textPath>
        </text>

        {SPARKLE_POSITIONS.map(([x, y]) => (
          <text key={`${x}-${y}`} x={x} y={y} fontSize="16" fill="#eab308" textAnchor="middle" opacity="0.85">
            ✦
          </text>
        ))}
      </svg>

      <div className="absolute inset-0 flex items-center justify-center pt-[14%]">
        <GemEmblem className="h-[42%] w-[42%]" detailed />
      </div>
    </div>
  )
}
