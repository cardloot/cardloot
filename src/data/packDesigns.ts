export interface PackDesign {
  gradient: string
  numberLabel: string
}

const DEFAULT_PACK_DESIGN: PackDesign = {
  gradient: 'linear-gradient(160deg, #1e3a8a 0%, #1e1b4b 45%, #4c1d95 75%, #1e1b4b 100%)',
  numberLabel: '?',
}

// Une entrée par set. Ajouter un nouveau set = ajouter une entrée ici, sans
// toucher à ClosedPack.tsx.
const PACK_DESIGNS: Record<string, PackDesign> = {
  'sv03.5': {
    gradient: 'linear-gradient(160deg, #1e3a8a 0%, #1e1b4b 45%, #4c1d95 75%, #1e1b4b 100%)',
    numberLabel: '151',
  },
}

export function getPackDesign(setId: string): PackDesign {
  return PACK_DESIGNS[setId] ?? DEFAULT_PACK_DESIGN
}
