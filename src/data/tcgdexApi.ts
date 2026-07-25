import setData from './set-cards.fr.json'

export interface PokemonCard {
  id: string
  localId: string
  name: string
  rarity: string
  category: string
  images: {
    small: string
    large: string
  }
  setName: string
}

export const SET_ID = setData.setId
export const SET_NAME = setData.setName
export const SET_LOGO = `${setData.logo}.png`
export const SET_SYMBOL = `${setData.symbol}.png`
export const OFFICIAL_COUNT = setData.officialCount

// TCGdex renvoie des libellés de rareté bruts qui ne correspondent pas
// toujours au nom officiel utilisé par la communauté Pokémon TCG (ex.
// "Ultra Rare" désigne en réalité le palier "Illustration Ultra Rare").
const RARITY_NAME_MAP: Record<string, string> = {
  Commune: 'Commune',
  'Peu Commune': 'Peu Commune',
  Rare: 'Rare',
  'Double rare': 'Double Rare',
  'Illustration rare': 'Illustration Rare',
  'Ultra Rare': 'Illustration Ultra Rare',
  'Illustration spéciale rare': 'Illustration Spéciale Rare',
  'Hyper rare': 'Hyper Rare',
}

function normalizeRarity(rawRarity: string): string {
  return RARITY_NAME_MAP[rawRarity] ?? rawRarity
}

type CardsByRarity = Record<string, PokemonCard[]>

let cached: CardsByRarity | null = null

function buildCards(): PokemonCard[] {
  return setData.cards.map((card) => ({
    id: card.id,
    localId: card.localId,
    name: card.name,
    rarity: normalizeRarity(card.rarity),
    category: card.category,
    images: {
      small: `${card.image}/low.png`,
      large: `${card.image}/high.png`,
    },
    setName: setData.setName,
  }))
}

export function getCardsByRarity(): Promise<CardsByRarity> {
  if (!cached) {
    const grouped: CardsByRarity = {}
    for (const card of buildCards()) {
      if (!grouped[card.rarity]) grouped[card.rarity] = []
      grouped[card.rarity].push(card)
    }
    cached = grouped
  }
  return Promise.resolve(cached)
}
