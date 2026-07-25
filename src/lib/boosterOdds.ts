import type { PokemonCard } from '../data/tcgdexApi'

const COMMON = 'Commune'
const UNCOMMON = 'Peu Commune'
const RARE = 'Rare'
const DOUBLE_RARE = 'Double Rare' // cartes "-ex"
const ILLUSTRATION_RARE = 'Illustration Rare'
const ILLUSTRATION_ULTRA_RARE = 'Illustration Ultra Rare'
const ILLUSTRATION_SPECIALE_RARE = 'Illustration Spéciale Rare'
const HYPER_RARE = 'Hyper Rare'

// Tirages simplifiés mais cohérents (odds officielles non publiées par The
// Pokémon Company) : 9 cartes Commune/Peu Commune + 1 slot "hit" pondéré
// vers les paliers les plus prestigieux du set.
const BOOSTER_SLOTS: string[] = [...Array(6).fill(COMMON), ...Array(3).fill(UNCOMMON)]

const HIT_SLOT_ODDS: { rarity: string; weight: number }[] = [
  { rarity: RARE, weight: 0.45 },
  { rarity: DOUBLE_RARE, weight: 0.25 },
  { rarity: ILLUSTRATION_RARE, weight: 0.15 },
  { rarity: ILLUSTRATION_ULTRA_RARE, weight: 0.08 },
  { rarity: ILLUSTRATION_SPECIALE_RARE, weight: 0.05 },
  { rarity: HYPER_RARE, weight: 0.02 },
]

export const SPECIAL_RARITIES = new Set([
  DOUBLE_RARE,
  ILLUSTRATION_RARE,
  ILLUSTRATION_ULTRA_RARE,
  ILLUSTRATION_SPECIALE_RARE,
  HYPER_RARE,
])

const RARITY_RANK: Record<string, number> = {
  [COMMON]: 0,
  [UNCOMMON]: 1,
  [RARE]: 2,
  [DOUBLE_RARE]: 3,
  [ILLUSTRATION_RARE]: 4,
  [ILLUSTRATION_ULTRA_RARE]: 5,
  [ILLUSTRATION_SPECIALE_RARE]: 6,
  [HYPER_RARE]: 7,
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// Comme dans les boosters modernes (Écarlate & Violet), le "hit" est déjà
// imprimé en dernière position du paquet, avec une deuxième carte notable
// juste avant — plus besoin de "pack trick". Le reste est mélangé.
function orderForReveal(cards: PokemonCard[]): PokemonCard[] {
  const sorted = [...cards].sort(
    (a, b) => (RARITY_RANK[a.rarity] ?? 0) - (RARITY_RANK[b.rarity] ?? 0),
  )
  const rarest = sorted[sorted.length - 1]
  const secondRarest = sorted[sorted.length - 2]
  const rest = sorted.slice(0, sorted.length - 2)
  return [...shuffle(rest), secondRarest, rarest]
}

function pickWeightedRarity(): string {
  const roll = Math.random()
  let cumulative = 0
  for (const { rarity, weight } of HIT_SLOT_ODDS) {
    cumulative += weight
    if (roll <= cumulative) return rarity
  }
  return HIT_SLOT_ODDS[HIT_SLOT_ODDS.length - 1].rarity
}

export function isSpecialRarity(rarity: string): boolean {
  return SPECIAL_RARITIES.has(rarity)
}

export function openBooster(cardsByRarity: Record<string, PokemonCard[]>): PokemonCard[] {
  const slots = [...BOOSTER_SLOTS, pickWeightedRarity()]

  const drawn = slots.map((rarity) => {
    const pool = cardsByRarity[rarity]
    if (!pool || pool.length === 0) {
      const fallbackRarity = Object.keys(cardsByRarity)[0]
      return pickRandom(cardsByRarity[fallbackRarity])
    }
    return pickRandom(pool)
  })

  return orderForReveal(drawn)
}
