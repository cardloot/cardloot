import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabaseClient'

export function useAuth() {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  const [authError, setAuthError] = useState<string | null>(null)

  useEffect(() => {
    console.debug('[auth] localStorage accessible au chargement :', window.__storageOk, window.__storageError ?? '')

    // __earlyHash/__earlySearch sont capturés dans index.html, avant que
    // React ou supabase-js n'aient pu s'exécuter — supabase-js ne vide le
    // hash (#access_token=...) qu'en cas de succès du callback, donc ce
    // snapshot est le seul endroit fiable pour voir si le fragment est
    // arrivé intact, quel que soit le résultat.
    const earlyHash = window.__earlyHash ?? ''
    const earlySearch = window.__earlySearch ?? ''
    if (earlyHash || earlySearch) {
      const params = new URLSearchParams(earlyHash ? earlyHash.slice(1) : earlySearch)
      console.debug('[auth] fragment/query au tout premier chargement :', {
        raw: earlyHash || earlySearch,
        hasAccessToken: params.has('access_token'),
        hasCode: params.has('code'),
        hasError: params.has('error'),
      })
      const callbackError = params.get('error_description') || params.get('error')
      if (callbackError) {
        console.error('[auth] Erreur dans le callback OAuth :', callbackError)
        setAuthError(callbackError)
      }
    }

    supabase.auth.getSession().then(({ data, error }) => {
      console.debug('[auth] getSession() résolu, session trouvée :', !!data.session)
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
