export interface RarityStyle {
  border: string
  badge: string
  communityTerm?: string
}

export const RARITY_STYLES: Record<string, RarityStyle> = {
  Commune: { border: 'border-slate-400', badge: 'bg-slate-600 text-slate-100' },
  'Peu Commune': { border: 'border-emerald-400', badge: 'bg-emerald-600 text-emerald-50' },
  Rare: { border: 'border-sky-400', badge: 'bg-sky-600 text-sky-50' },
  'Double Rare': { border: 'border-violet-400', badge: 'bg-violet-600 text-violet-50' },
  'Illustration Rare': {
    border: 'border-amber-400',
    badge: 'bg-amber-600 text-amber-50',
    communityTerm: 'Full Art',
  },
  'Illustration Ultra Rare': {
    border: 'border-rose-400',
    badge: 'bg-rose-600 text-rose-50',
    communityTerm: 'Full Art',
  },
  'Illustration Spéciale Rare': {
    border: 'border-fuchsia-400',
    badge: 'bg-fuchsia-600 text-fuchsia-50',
    communityTerm: 'Alt Art',
  },
  'Hyper Rare': { border: 'border-yellow-300', badge: 'bg-yellow-500 text-yellow-950' },
}

export const DEFAULT_RARITY_STYLE: RarityStyle = RARITY_STYLES.Commune
