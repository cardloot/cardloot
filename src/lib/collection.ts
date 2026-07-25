import type { PokemonCard } from '../data/tcgdexApi'

export interface CollectionEntry {
  card: PokemonCard
  quantity: number
}

export type Collection = Record<string, CollectionEntry>

export interface AddCardsResult {
  collection: Collection
  touchedIds: string[]
}

export function addCards(collection: Collection, newCards: PokemonCard[]): AddCardsResult {
  const next: Collection = { ...collection }
  const touched = new Set<string>()

  for (const card of newCards) {
    const existing = next[card.id]
    next[card.id] = existing
      ? { card: existing.card, quantity: existing.quantity + 1 }
      : { card, quantity: 1 }
    touched.add(card.id)
  }

  return { collection: next, touchedIds: [...touched] }
}

export function sortedEntries(collection: Collection): CollectionEntry[] {
  return Object.values(collection).sort((a, b) => Number(a.card.localId) - Number(b.card.localId))
}
