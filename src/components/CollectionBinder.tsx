import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { CollectionEntry } from '../lib/collection'
import { RARITY_STYLES, DEFAULT_RARITY_STYLE } from '../lib/rarityStyles'
import { getRaritySymbol } from '../lib/raritySymbol'
import CardDetailModal from './CardDetailModal'

interface CollectionBinderProps {
  entries: CollectionEntry[]
  officialCount: number
  recentlyTouchedIds: Set<string>
  onBack: () => void
}

export default function CollectionBinder({
  entries,
  officialCount,
  recentlyTouchedIds,
  onBack,
}: CollectionBinderProps) {
  const [selectedEntry, setSelectedEntry] = useState<CollectionEntry | null>(null)

  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-6">
      <div className="text-center">
        <h2 className="text-xl font-bold text-white">Mon classeur</h2>
        <p className="text-sm text-slate-400">
          {entries.length} carte{entries.length !== 1 ? 's' : ''} différente
          {entries.length !== 1 ? 's' : ''} sur {officialCount}
        </p>
      </div>

      {entries.length === 0 ? (
        <p className="max-w-xs text-center text-sm text-slate-400">
          Ton classeur est vide pour l’instant. Ouvre un premier booster pour commencer ta
          collection !
        </p>
      ) : (
        <div className="grid w-full grid-cols-2 gap-3 overflow-x-hidden sm:grid-cols-5">
          {entries.map((entry) => {
            const { card, quantity } = entry
            const style = RARITY_STYLES[card.rarity] ?? DEFAULT_RARITY_STYLE
            const raritySymbol = getRaritySymbol(card.rarity)
            const isNew = recentlyTouchedIds.has(card.id)
            return (
              <motion.div
                key={card.id}
                layout
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                onClick={() => setSelectedEntry(entry)}
                className={`relative flex cursor-pointer select-none flex-col overflow-hidden rounded-lg border bg-slate-800 transition hover:scale-[1.03] ${style.border} ${
                  isNew ? 'animate-new-card-glow' : ''
                }`}
              >
                {quantity > 1 && (
                  <span className="absolute right-1 top-1 z-10 rounded-full bg-black/70 px-1.5 py-0.5 text-[10px] font-bold text-white">
                    x{quantity}
                  </span>
                )}
                <motion.div layoutId={`card-image-${card.id}`} className="aspect-[5/7] w-full overflow-hidden">
                  <img
                    src={card.images.small}
                    alt={card.name}
                    className="h-full w-full object-cover"
                    draggable={false}
                  />
                </motion.div>
                <div className="flex flex-col gap-1 p-1.5">
                  <span className="truncate text-xs font-medium text-white">{card.name}</span>
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[10px] text-slate-400">
                      {card.localId}/{officialCount}
                    </span>
                    <span className={`text-xs leading-none ${raritySymbol.className}`}>
                      {raritySymbol.symbol}
                    </span>
                  </div>
                  <span className={`w-fit rounded-full px-1.5 py-0.5 text-[10px] font-bold ${style.badge}`}>
                    {card.rarity}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>
      )}

      <button
        type="button"
        onClick={onBack}
        className="rounded-full bg-yellow-400 px-6 py-3 font-bold text-slate-900 shadow-lg transition hover:bg-yellow-300 active:scale-95"
      >
        🏠 Retour au menu
      </button>

      <AnimatePresence>
        {selectedEntry && (
          <CardDetailModal
            card={selectedEntry.card}
            quantity={selectedEntry.quantity}
            officialCount={officialCount}
            onClose={() => setSelectedEntry(null)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
