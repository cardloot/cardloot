import GemEmblem from './GemEmblem'
import { getPackDesign } from '../data/packDesigns'

interface ClosedPackProps {
  setId: string
  disabled: boolean
  statusMessage?: string
  onOpen: () => void
}

export default function ClosedPack({ setId, disabled, statusMessage, onOpen }: ClosedPackProps) {
  const design = getPackDesign(setId)

  return (
    <div className="flex flex-col items-center gap-8">
      <button
        type="button"
        disabled={disabled}
        onClick={onOpen}
        className={`relative h-96 aspect-[199/342] select-none overflow-hidden rounded-2xl border-4 border-yellow-400/90 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.7)] transition-transform duration-200 ease-in-out hover:scale-[1.03] active:scale-95 disabled:opacity-60 disabled:hover:scale-100 ${
          disabled ? '' : 'animate-pack-bounce'
        }`}
        style={{ background: design.gradient }}
      >
        {/* Foil diagonal texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              'repeating-linear-gradient(45deg, transparent 0 10px, rgba(255,255,255,0.06) 10px 20px)',
          }}
        />
        <div className="animate-holo-sweep pointer-events-none absolute -inset-y-10 -left-1/2 w-1/3 bg-white/25 blur-md" />

        <div className="relative flex h-full flex-col items-center justify-between p-4 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.35em] text-yellow-300">
            Booster
          </span>

          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-2">
              <span className="text-sm text-yellow-400/80">✦</span>
              <span
                className="bg-gradient-to-b from-amber-100 via-yellow-300 to-amber-400 bg-clip-text text-2xl font-black uppercase tracking-wide text-transparent drop-shadow-[0_2px_3px_rgba(0,0,0,0.5)]"
                style={{ fontFamily: "'Cinzel', Georgia, serif" }}
              >
                Cardloot
              </span>
              <span className="text-sm text-yellow-400/80">✦</span>
            </div>
            <span
              className="bg-gradient-to-b from-amber-100 via-yellow-300 to-amber-500 bg-clip-text text-7xl font-black italic leading-[0.9] text-transparent drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)]"
              style={{ fontFamily: "'Cinzel', Georgia, serif", WebkitTextStroke: '1.5px rgba(30,27,75,0.65)' }}
            >
              {design.numberLabel}
            </span>
          </div>

          <GemEmblem className="h-16 w-16" detailed={false} />
        </div>

        {/* Seal seam near the top, like a real foil pack */}
        <div className="pointer-events-none absolute inset-x-0 top-12 h-2 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      </button>

      <p className="text-sm text-slate-400">
        {disabled ? (statusMessage ?? 'Chargement des cartes…') : 'Touche le booster pour l’ouvrir'}
      </p>
    </div>
  )
}
