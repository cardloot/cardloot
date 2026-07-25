import { useState } from 'react'
import { motion } from 'framer-motion'
import type { PokemonCard } from '../data/tcgdexApi'
import { isSpecialRarity } from '../lib/boosterOdds'
import { RARITY_STYLES, DEFAULT_RARITY_STYLE } from '../lib/rarityStyles'
import { getRaritySymbol } from '../lib/raritySymbol'
import CardBack from './CardBack'

interface CardRevealProps {
  card: PokemonCard
  officialCount: number
  flipped: boolean
  index: number
  total: number
  onFlip: () => void
  onNext: () => void
}

const SPARKLE_POSITIONS = [
  { top: '10%', left: '15%', delay: 0 },
  { top: '20%', left: '75%', delay: 0.3 },
  { top: '60%', left: '10%', delay: 0.6 },
  { top: '75%', left: '80%', delay: 0.9 },
  { top: '45%', left: '50%', delay: 0.45 },
]

export default function CardReveal({
  card,
  officialCount,
  flipped,
  index,
  total,
  onFlip,
  onNext,
}: CardRevealProps) {
  const [hasPeeked, setHasPeeked] = useState(false)
  const isLast = index === total - 1
  const special = isSpecialRarity(card.rarity)
  const style = RARITY_STYLES[card.rarity] ?? DEFAULT_RARITY_STYLE
  const raritySymbol = getRaritySymbol(card.rarity)
  const isPeeking = isLast && hasPeeked && !flipped

  function handleCardClick() {
    if (flipped) {
      onNext()
      return
    }
    if (isLast && !hasPeeked) {
      setHasPeeked(true)
      return
    }
    onFlip()
  }

  let promptText = 'Touche la carte pour la révéler'
  if (flipped) promptText = 'Touche la carte pour continuer'
  else if (isPeeking) promptText = 'Une carte spéciale sort du paquet…'

  return (
    <div className="flex select-none flex-col items-center gap-6">
      <p className="text-sm font-medium text-slate-400">
        Carte {index + 1} / {total}
      </p>

      <div className="select-none [perspective:1200px]" onClick={handleCardClick}>
        <motion.div
          className="relative h-96 w-64 cursor-pointer [transform-style:preserve-3d]"
          animate={{ rotateY: flipped ? 180 : 0, y: isPeeking ? -16 : 0 }}
          transition={{
            rotateY: { duration: 0.6, ease: 'easeInOut' },
            y: { duration: 1.2, ease: 'easeOut' },
          }}
        >
          <div className="absolute inset-0 overflow-hidden rounded-2xl shadow-lg [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:translateZ(0)]">
            {!flipped && (
              <>
                <CardBack className="h-full w-full" />

                {isPeeking && (
                  <motion.div
                    className="absolute bottom-3 right-3 flex h-14 w-14 items-center justify-center rounded-full bg-black/70 backdrop-blur-sm"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.1, ease: 'easeOut' }}
                  >
                    <span className={`text-2xl leading-none ${raritySymbol.className}`}>
                      {raritySymbol.symbol}
                    </span>
                  </motion.div>
                )}
              </>
            )}
          </div>

          <div
            className={`absolute inset-0 overflow-hidden rounded-2xl border-4 bg-slate-900 [backface-visibility:hidden] [-webkit-backface-visibility:hidden] ${style.border}`}
            style={{ transform: 'rotateY(180deg) translateZ(0)' }}
          >
            {flipped && (
              <>
                <img
                  src={card.images.large}
                  alt={card.name}
                  className="h-full w-full object-cover"
                  draggable={false}
                />

                {special && (
                  <>
                    <div className="pointer-events-none absolute inset-0 mix-blend-screen">
                      <div className="animate-holo-sweep absolute -inset-y-1/2 left-0 h-[200%] w-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                    </div>
                    {SPARKLE_POSITIONS.map((s, i) => (
                      <span
                        key={i}
                        className="animate-sparkle pointer-events-none absolute text-lg text-white drop-shadow"
                        style={{ top: s.top, left: s.left, animationDelay: `${s.delay}s` }}
                      >
                        ✦
                      </span>
                    ))}
                  </>
                )}

                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-black/70 px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className={`text-sm leading-none ${raritySymbol.className}`}>
                      {raritySymbol.symbol}
                    </span>
                    <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${style.badge}`}>
                      {card.rarity}
                    </span>
                    {style.communityTerm && (
                      <span className="text-[10px] italic text-slate-400">
                        ({style.communityTerm})
                      </span>
                    )}
                  </div>
                  <span className="shrink-0 text-[10px] text-slate-300">
                    {card.localId}/{officialCount}
                  </span>
                </div>
              </>
            )}
          </div>
        </motion.div>
      </div>

      <p className="text-sm text-slate-400">{promptText}</p>
    </div>
  )
}
