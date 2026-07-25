export interface RaritySymbolInfo {
  symbol: string
  className: string
}

const RARITY_SYMBOLS: Record<string, RaritySymbolInfo> = {
  Commune: { symbol: '●', className: 'text-slate-300' },
  'Peu Commune': { symbol: '◆', className: 'text-slate-300' },
  Rare: { symbol: '★', className: 'text-slate-100' },
  'Double Rare': { symbol: '★★', className: 'text-slate-100' },
  'Illustration Rare': {
    symbol: '★',
    className: 'text-amber-400 [text-shadow:0_0_4px_rgba(251,191,36,0.9)]',
  },
  'Illustration Ultra Rare': {
    symbol: '★★',
    className: 'text-slate-200 [text-shadow:0_0_4px_rgba(226,232,240,0.9)]',
  },
  'Illustration Spéciale Rare': {
    symbol: '★★',
    className: 'text-amber-300 [text-shadow:0_0_5px_rgba(252,211,77,0.95)]',
  },
  'Hyper Rare': {
    symbol: '★★★',
    className: 'text-amber-300 [text-shadow:0_0_6px_rgba(252,211,77,1)]',
  },
}

const DEFAULT_SYMBOL: RaritySymbolInfo = RARITY_SYMBOLS.Commune

export function getRaritySymbol(rarity: string): RaritySymbolInfo {
  return RARITY_SYMBOLS[rarity] ?? DEFAULT_SYMBOL
}
