import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabaseClient'

export function useAuth() {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  const [authError, setAuthError] = useState<string | null>(null)

  useEffect(() => {
    // supabase-js ne vide le hash de l'URL (#access_token=...) qu'en cas de
    // succès du callback OAuth ; en cas d'échec, elle avale l'erreur en
    // silence (pas de log par défaut, getSession() ne la remonte pas non
    // plus) et le hash brut reste intact. On le parse nous-mêmes pour ne pas
    // perdre cette info de diagnostic.
    if (window.location.hash || window.location.search) {
      console.debug('[auth] URL au chargement :', window.location.href)
      const params = new URLSearchParams(
        window.location.hash ? window.location.hash.slice(1) : window.location.search,
      )
      const callbackError = params.get('error_description') || params.get('error')
      if (callbackError) {
        console.error('[auth] Erreur dans le callback OAuth :', callbackError)
        setAuthError(callbackError)
      }
    }

    supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        console.error('[auth] Erreur getSession()', error)
        setAuthError(error.message)
      }
      setSession(data.session)
      setLoading(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((event, newSession) => {
      console.debug('[auth] onAuthStateChange', event)
      setSession(newSession)
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  function signInWithGoogle() {
    return supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    })
  }

  function signOut() {
    return supabase.auth.signOut()
  }

  return { session, user: session?.user ?? null, loading, authError, signInWithGoogle, signOut }
}
