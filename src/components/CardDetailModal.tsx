import type { PointerEvent } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion'
import type { PokemonCard } from '../data/tcgdexApi'
import { isSpecialRarity } from '../lib/boosterOdds'
import { RARITY_STYLES, DEFAULT_RARITY_STYLE } from '../lib/rarityStyles'
import { getRaritySymbol } from '../lib/raritySymbol'

interface CardDetailModalProps {
  card: PokemonCard
  quantity: number
  officialCount: number
  onClose: () => void
}

const SPARKLE_POSITIONS = [
  { top: '10%', left: '15%', delay: 0 },
  { top: '20%', left: '75%', delay: 0.3 },
  { top: '60%', left: '10%', delay: 0.6 },
  { top: '75%', left: '80%', delay: 0.9 },
  { top: '45%', left: '50%', delay: 0.45 },
]

export default function CardDetailModal({ card, quantity, officialCount, onClose }: CardDetailModalProps) {
  const style = RARITY_STYLES[card.rarity] ?? DEFAULT_RARITY_STYLE
  const raritySymbol = getRaritySymbol(card.rarity)
  const special = isSpecialRarity(card.rarity)

  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(y, [0, 1], [14, -14]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(x, [0, 1], [-14, 14]), { stiffness: 200, damping: 20 })
  const shineX = useTransform(x, (v) => `${v * 100}%`)
  const shineY = useTransform(y, (v) => `${v * 100}%`)
  const shineBackground = useMotionTemplate`radial-gradient(circle at ${shineX} ${shineY}, rgba(255,255,255,0.55), transparent 45%)`

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width)
    y.set((e.clientY - rect.top) / rect.height)
  }

  function handlePointerLeave() {
    x.set(0.5)
    y.set(0.5)
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 flex select-none flex-col items-center justify-center gap-6 bg-black/80 p-6 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Fermer"
        className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-800/80 text-lg text-white transition hover:bg-slate-700"
      >
        ✕
      </button>

      <motion.div
        layoutId={`card-image-${card.id}`}
        className="w-full max-w-xs"
        style={{ perspective: 1000 }}
        onClick={(e) => e.stopPropagation()}
      >
        <motion.div
          className={`relative aspect-[5/7] w-full overflow-hidden rounded-2xl border-4 shadow-2xl ${style.border}`}
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <img
            src={card.images.large}
            alt={card.name}
            className="h-full w-full object-cover"
            draggable={false}
          />

          <motion.div
            className="pointer-events-none absolute inset-0"
            style={{ background: shineBackground, mixBlendMode: 'overlay' }}
          />

          {special && (
            <>
              <div className="pointer-events-none absolute inset-0 mix-blend-screen">
                <div className="animate-holo-sweep absolute -inset-y-1/2 left-0 h-[200%] w-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent" />
              </div>
              {SPARKLE_POSITIONS.map((s, i) => (
                <span
                  key={i}
                  className="animate-sparkle pointer-events-none absolute text-xl text-white drop-shadow"
                  style={{ top: s.top, left: s.left, animationDelay: `${s.delay}s` }}
                >
                  ✦
                </span>
              ))}
            </>
          )}
        </motion.div>
      </motion.div>

      <div className="flex flex-col items-center gap-2 text-center">
        <div className="flex items-center gap-2">
          <span className={`text-sm leading-none ${raritySymbol.className}`}>{raritySymbol.symbol}</span>
          <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${style.badge}`}>
            {card.rarity}
          </span>
          {quantity > 1 && (
            <span className="rounded-full bg-black/60 px-2 py-0.5 text-xs font-bold text-white">
              x{quantity}
            </span>
          )}
        </div>
        {style.communityTerm && (
          <span className="text-xs italic text-slate-400">({style.communityTerm})</span>
        )}
        <span className="text-xs text-slate-400">
          {card.localId}/{officialCount}
        </span>
      </div>
    </motion.div>
  )
}
