interface MainMenuProps {
  onOpenBooster: () => void
  onViewBinder: () => void
  binderCount: number
  officialCount: number
}

export default function MainMenu({
  onOpenBooster,
  onViewBinder,
  binderCount,
  officialCount,
}: MainMenuProps) {
  return (
    <div className="flex w-full max-w-md flex-col gap-4 sm:flex-row">
      <button
        type="button"
        onClick={onOpenBooster}
        className="group flex flex-1 flex-col items-center gap-3 rounded-2xl border-2 border-yellow-400/80 bg-gradient-to-b from-indigo-900/60 to-slate-900 p-6 text-center shadow-lg transition hover:scale-[1.03] hover:border-yellow-300 active:scale-95"
      >
        <span className="text-4xl transition group-hover:scale-110">🎁</span>
        <span className="text-lg font-black uppercase tracking-wide text-white">
          Ouvrir un booster
        </span>
        <span className="text-xs text-slate-400">Tente ta chance sur un nouveau paquet</span>
      </button>

      <button
        type="button"
        onClick={onViewBinder}
        className="group flex flex-1 flex-col items-center gap-3 rounded-2xl border-2 border-yellow-400/80 bg-gradient-to-b from-indigo-900/60 to-slate-900 p-6 text-center shadow-lg transition hover:scale-[1.03] hover:border-yellow-300 active:scale-95"
      >
        <span className="text-4xl transition group-hover:scale-110">📖</span>
        <span className="text-lg font-black uppercase tracking-wide text-white">
          Mon classeur
        </span>
        <span className="text-xs text-slate-400">
          {binderCount}/{officialCount} cartes
        </span>
      </button>
    </div>
  )
}
