import { useEffect, useState } from 'react'

export const MAX_TOKENS = 6
export const REFILL_INTERVAL_MS = 60 * 60 * 1000

export interface EffectiveTokens {
  tokens: number
  nextRefillAt: Date | null
}

// Miroir côté client de la logique de consume_token() en base : jauge qui
// recharge d'1 booster par heure jusqu'au plafond MAX_TOKENS. `lastTokenRefill`
// est l'ancre de la dernière heure entière créditée (pas juste "dernière conso") :
// le serveur ne l'avance que par heures entières, pour ne jamais perdre la
// fraction d'heure déjà accumulée avant la prochaine consommation.
export function computeEffectiveTokens(tokensAvailable: number, lastTokenRefill: string): EffectiveTokens {
  const last = new Date(lastTokenRefill).getTime()
  const elapsed = Date.now() - last
  const wholeHoursElapsed = Math.floor(elapsed / REFILL_INTERVAL_MS)

  const tokens = Math.min(MAX_TOKENS, tokensAvailable + wholeHoursElapsed)

  if (tokens >= MAX_TOKENS) {
    return { tokens: MAX_TOKENS, nextRefillAt: null }
  }

  const nextRefillAt = new Date(last + (wholeHoursElapsed + 1) * REFILL_INTERVAL_MS)
  return { tokens, nextRefillAt }
}

// Source unique pour tout composant qui doit afficher OU décider à partir des
// jetons : recalcule via computeEffectiveTokens() et se rafraîchit chaque minute,
// pour que l'affichage (TokenCounter) et la logique de blocage du pack
// (BoosterOpeningScreen) ne puissent jamais diverger.
export function useEffectiveTokens(tokensAvailable: number, lastTokenRefill: string | null): EffectiveTokens {
  const [, forceTick] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => forceTick((n) => n + 1), 60_000)
    return () => clearInterval(interval)
  }, [])

  if (!lastTokenRefill) return { tokens: tokensAvailable, nextRefillAt: null }
  return computeEffectiveTokens(tokensAvailable, lastTokenRefill)
}

export function formatCountdown(target: Date): string {
  const diffMs = target.getTime() - Date.now()
  if (diffMs <= 0) return '0 min'
  const totalMinutes = Math.ceil(diffMs / 60_000)
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  return hours > 0 ? `${hours}h ${String(minutes).padStart(2, '0')}min` : `${minutes} min`
}
