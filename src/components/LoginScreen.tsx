interface LoginScreenProps {
  onSignIn: () => void
  authError?: string | null
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20.4H24v7.2h11.3c-1.6 4.5-5.9 7.7-11.3 7.7-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.1-5.1C34.4 6.3 29.5 4.2 24 4.2 12.9 4.2 4 13.1 4 24.2s8.9 20 20 20c11.5 0 19.1-8.1 19.1-19.5 0-1.3-.1-2.3-.5-4.2z"
      />
      <path
        fill="#FF3D00"
        d="M6.3 14.7l5.9 4.3C13.9 15.4 18.6 12.2 24 12.2c3.1 0 5.9 1.2 8 3.1l5.1-5.1C34.4 6.3 29.5 4.2 24 4.2c-7.6 0-14.1 4.3-17.7 10.5z"
      />
      <path
        fill="#4CAF50"
        d="M24 44.2c5.4 0 10.2-2 13.8-5.4l-6.3-5.3c-2 1.5-4.6 2.5-7.5 2.5-5.3 0-9.8-3.2-11.4-7.7l-6.2 4.8C10 39.7 16.5 44.2 24 44.2z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20.4H24v7.2h11.3c-.8 2.2-2.2 4.1-4.1 5.4l6.3 5.3C41.4 34.9 44 30 44 24.2c0-1.3-.1-2.3-.4-3.7z"
      />
    </svg>
  )
}

export default function LoginScreen({ onSignIn, authError }: LoginScreenProps) {
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-6 rounded-2xl border-2 border-yellow-400/80 bg-gradient-to-b from-indigo-900/60 to-slate-900 p-8 text-center shadow-lg">
      <span className="text-4xl">🎴</span>
      <div>
        <h2 className="text-lg font-black uppercase tracking-wide text-white">Bienvenue</h2>
        <p className="mt-1 text-sm text-slate-400">
          Connecte-toi pour sauvegarder ta collection et tes jetons, sur tous tes appareils.
        </p>
      </div>
      {authError && (
        <p className="rounded-lg border border-red-500/50 bg-red-950/50 px-3 py-2 text-xs text-red-300">
          Échec de la connexion : {authError}
        </p>
      )}
      <button
        type="button"
        onClick={onSignIn}
        className="flex w-full items-center justify-center gap-3 rounded-full bg-white px-6 py-3 font-bold text-slate-900 shadow-lg transition hover:bg-slate-100 active:scale-95"
      >
        <GoogleIcon />
        Continuer avec Google
      </button>
    </div>
  )
}
