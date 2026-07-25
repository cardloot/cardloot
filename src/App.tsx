import { useAuth } from './hooks/useAuth'
import LoginScreen from './components/LoginScreen'
import BoosterOpeningScreen from './components/BoosterOpeningScreen'

function App() {
  const { session, loading, authError, signInWithGoogle, signOut } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-950">
        <p className="text-sm text-slate-400">Chargement…</p>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-950 px-4">
        <LoginScreen onSignIn={signInWithGoogle} authError={authError} />
      </div>
    )
  }

  return <BoosterOpeningScreen user={session.user} onSignOut={signOut} />
}

export default App
