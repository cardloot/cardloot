import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import type { User } from '@supabase/supabase-js'
import { getCardsByRarity, SET_ID, SET_NAME, OFFICIAL_COUNT, type PokemonCard } from '../data/tcgdexApi'
import { openBooster } from '../lib/boosterOdds'
import { addCards, sortedEntries, type Collection } from '../lib/collection'
import { ensurePlayerState, fetchCollection, addCardsRemote, consumeTokenRemote } from '../lib/cloudSync'
import { useEffectiveTokens } from '../lib/tokens'
import ClosedPack from './ClosedPack'
import PackTearAnimation from './PackTearAnimation'
import CardReveal from './CardReveal'
import OpeningSummary from './OpeningSummary'
import CollectionBinder from './CollectionBinder'
import MainMenu from './MainMenu'
import TokenCounter from './TokenCounter'

type Phase = 'idle' | 'tearing' | 'revealing' | 'summary'
type View = 'menu' | 'opening' | 'binder'

interface BoosterOpeningScreenProps {
  user: User
  onSignOut: () => void
}

export default function BoosterOpeningScreen({ user, onSignOut }: BoosterOpeningScreenProps) {
  const [cardsByRarity, setCardsByRarity] = useState<Record<string, PokemonCard[]> | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [phase, setPhase] = useState<Phase>('idle')
  const [view, setView] = useState<View>('menu')
  const [drawnCards, setDrawnCards] = useState<PokemonCard[]>([])
  const [revealIndex, setRevealIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [collection, setCollection] = useState<Collection>({})
  const [recentlyTouchedIds, setRecentlyTouchedIds] = useState<Set<string>>(new Set())
  const [tokensAvailable, setTokensAvailable] = useState(0)
  const [lastTokenRefill, setLastTokenRefill] = useState<string | null>(null)
  const [tokenError, setTokenError] = useState<string | null>(null)
  const [cloudReady, setCloudReady] = useState(false)

  useEffect(() => {
    getCardsByRarity()
      .then(setCardsByRarity)
      .catch((err) => setLoadError(err.message ?? 'Erreur de chargement des cartes'))
  }, [])

  useEffect(() => {
    let cancelled = false

    Promise.all([ensurePlayerState(user.id), fetchCollection()])
      .then(([playerState, remoteCollection]) => {
        if (cancelled) return
        setTokensAvailable(playerState.tokensAvailable)
        setLastTokenRefill(playerState.lastTokenRefill)
        setCollection(remoteCollection)
        setCloudReady(true)
      })
      .catch((err) => {
        if (cancelled) return
        setLoadError(err.message ?? 'Erreur de chargement de la sauvegarde')
      })

    return () => {
      cancelled = true
    }
  }, [user.id])

  const { tokens: effectiveTokens } = useEffectiveTokens(tokensAvailable, lastTokenRefill)

  async function handleOpen() {
    if (!cardsByRarity || effectiveTokens <= 0) return
    setTokenError(null)

    try {
      const nextState = await consumeTokenRemote()
      setTokensAvailable(nextState.tokensAvailable)
      setLastTokenRefill(nextState.lastTokenRefill)
    } catch {
      setTokenError('Plus de boosters disponibles pour l’instant, reviens plus tard.')
      return
    }

    const cards = openBooster(cardsByRarity)
    const { collection: nextCollection, touchedIds } = addCards(collection, cards)
    setCollection(nextCollection)
    setRecentlyTouchedIds(new Set(touchedIds))
    setDrawnCards(cards)
    setRevealIndex(0)
    setFlipped(false)
    setPhase('tearing')

    addCardsRemote(cards.map((c) => c.id)).catch((err) => {
      console.error('Échec de la sauvegarde des cartes', err)
    })
  }

  const handleTearDone = useCallback(() => {
    setPhase('revealing')
  }, [])

  function handleNextCard() {
    if (revealIndex < drawnCards.length - 1) {
      setRevealIndex((i) => i + 1)
      setFlipped(false)
    } else {
      setPhase('summary')
    }
  }

  function handleOpenAnother() {
    setPhase('idle')
  }

  function handleGoToOpening() {
    setPhase('idle')
    setView('opening')
  }

  const binderEntries = sortedEntries(collection)
  const showNav =
    view !== 'menu' && !(view === 'opening' && (phase === 'tearing' || phase === 'revealing'))
  const packDisabled = !cardsByRarity || !cloudReady || effectiveTokens <= 0
  const packStatusMessage = !cardsByRarity || !cloudReady
    ? 'Chargement des cartes…'
    : effectiveTokens <= 0
      ? 'Plus de boosters pour l’instant, reviens bientôt !'
      : undefined

  return (
    <div className="flex min-h-svh w-full flex-col items-center justify-center gap-8 overflow-x-hidden bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-950 px-4 py-10">
      <div className="flex flex-col items-center gap-2 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-yellow-400">
          Simulateur d'ouverture
        </p>
        <h1 className="text-2xl font-black text-white">Booster {SET_NAME}</h1>

        {cloudReady && lastTokenRefill && (
          <TokenCounter tokensAvailable={tokensAvailable} lastTokenRefill={lastTokenRefill} />
        )}

        {showNav && (
          <div className="mt-1 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setView('menu')}
              className="rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-semibold text-slate-200 transition hover:bg-slate-700"
            >
              🏠 Menu
            </button>
            <button
              type="button"
              onClick={() => (view === 'binder' ? handleGoToOpening() : setView('binder'))}
              className="rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-semibold text-slate-200 transition hover:bg-slate-700"
            >
              {view === 'binder' ? '🎁 Ouvrir un booster' : `📖 Mon classeur (${binderEntries.length})`}
            </button>
            <button
              type="button"
              onClick={onSignOut}
              className="rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-semibold text-slate-200 transition hover:bg-slate-700"
            >
              🚪 Déconnexion
            </button>
          </div>
        )}
      </div>

      {loadError && (
        <p className="max-w-xs text-center text-sm text-red-400">
          Impossible de charger les cartes ({loadError}). Vérifie ta connexion et recharge la page.
        </p>
      )}

      {tokenError && <p className="max-w-xs text-center text-sm text-amber-400">{tokenError}</p>}

      {view === 'menu' && (
        <motion.div key="menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <MainMenu
            onOpenBooster={handleGoToOpening}
            onViewBinder={() => setView('binder')}
            binderCount={binderEntries.length}
            officialCount={OFFICIAL_COUNT}
          />
        </motion.div>
      )}

      {view === 'binder' && (
        <motion.div key="binder" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <CollectionBinder
            entries={binderEntries}
            officialCount={OFFICIAL_COUNT}
            recentlyTouchedIds={recentlyTouchedIds}
            onBack={() => setView('menu')}
          />
        </motion.div>
      )}

      {view === 'opening' && (
        <motion.div key="opening" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {phase === 'idle' && (
            <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <ClosedPack
                setId={SET_ID}
                disabled={packDisabled}
                statusMessage={packStatusMessage}
                onOpen={handleOpen}
              />
            </motion.div>
          )}

          {phase === 'tearing' && (
            <motion.div key="tearing" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <PackTearAnimation onDone={handleTearDone} />
            </motion.div>
          )}

          {phase === 'revealing' && drawnCards[revealIndex] && (
            <motion.div
              key={`reveal-${revealIndex}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <CardReveal
                card={drawnCards[revealIndex]}
                officialCount={OFFICIAL_COUNT}
                flipped={flipped}
                index={revealIndex}
                total={drawnCards.length}
                onFlip={() => setFlipped(true)}
                onNext={handleNextCard}
              />
            </motion.div>
          )}

          {phase === 'summary' && (
            <motion.div key="summary" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <OpeningSummary
                cards={drawnCards}
                officialCount={OFFICIAL_COUNT}
                onOpenAnother={handleOpenAnother}
                onViewBinder={() => setView('binder')}
              />
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  )
}
