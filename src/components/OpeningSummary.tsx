import { motion } from 'framer-motion'
import type { PokemonCard } from '../data/tcgdexApi'
import { isSpecialRarity } from '../lib/boosterOdds'
import { RARITY_STYLES, DEFAULT_RARITY_STYLE } from '../lib/rarityStyles'
import { getRaritySymbol } from '../lib/raritySymbol'

interface OpeningSummaryProps {
  cards: PokemonCard[]
  officialCount: number
  onOpenAnother: () => void
  onViewBinder: () => void
}

export default function OpeningSummary({
  cards,
  officialCount,
  onOpenAnother,
  onViewBinder,
}: OpeningSummaryProps) {
  const bestPull = cards.find((c) => isSpecialRarity(c.rarity))

  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-6">
      <h2 className="text-xl font-bold text-white">Cartes obtenues</h2>

      <div className="grid w-full select-none grid-cols-2 gap-3 overflow-x-hidden sm:grid-cols-5">
        {cards.map((card, i) => {
          const style = RARITY_STYLES[card.rarity] ?? DEFAULT_RARITY_STYLE
          const raritySymbol = getRaritySymbol(card.rarity)
          return (
            <motion.div
              key={`${card.id}-${i}`}
              className="flex flex-col overflow-hidden rounded-lg border border-slate-700 bg-slate-800"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="aspect-[5/7] w-full overflow-hidden">
                <img
                  src={card.images.small}
                  alt={card.name}
                  className="h-full w-full object-cover"
                  draggable={false}
                />
              </div>
              <div className="flex flex-col gap-1 p-1.5">
                <div className="flex items-center justify-between gap-1">
                  <span className="truncate text-xs font-medium text-white">{card.name}</span>
                  <span className="shrink-0 text-[10px] text-slate-400">
                    {card.localId}/{officialCount}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span className={`text-xs leading-none ${raritySymbol.className}`}>
                    {raritySymbol.symbol}
                  </span>
                  <span className={`w-fit rounded-full px-1.5 py-0.5 text-[10px] font-bold ${style.badge}`}>
                    {card.rarity}
                  </span>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      <p className="text-sm text-slate-400">
        {bestPull
          ? `✨ Tu as touché une carte ${bestPull.rarity} !`
          : 'Pas de coup de chance cette fois, retente ta chance.'}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onOpenAnother}
          className="rounded-full bg-yellow-400 px-6 py-3 font-bold text-slate-900 shadow-lg transition hover:bg-yellow-300 active:scale-95"
        >
          Ouvrir un autre booster
        </button>
        <button
          type="button"
          onClick={onViewBinder}
          className="rounded-full border border-slate-600 bg-slate-800 px-6 py-3 font-bold text-white shadow-lg transition hover:bg-slate-700 active:scale-95"
        >
          Voir mon classeur
        </button>
      </div>
    </div>
  )
}
