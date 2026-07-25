import { supabase } from './supabaseClient'
import { getCardsByRarity, type PokemonCard } from '../data/tcgdexApi'
import type { Collection } from './collection'

export interface PlayerState {
  tokensAvailable: number
  lastTokenRefill: string
}

export async function ensurePlayerState(userId: string): Promise<PlayerState> {
  const { data, error } = await supabase
    .from('player_state')
    .select('tokens_available, last_token_refill')
    .eq('user_id', userId)
    .maybeSingle()

  if (error) throw error
  if (data) return { tokensAvailable: data.tokens_available, lastTokenRefill: data.last_token_refill }

  const { data: inserted, error: insertError } = await supabase
    .from('player_state')
    .insert({ user_id: userId })
    .select('tokens_available, last_token_refill')
    .single()

  if (insertError) throw insertError
  return { tokensAvailable: inserted.tokens_available, lastTokenRefill: inserted.last_token_refill }
}

export async function fetchCollection(): Promise<Collection> {
  const { data, error } = await supabase.from('user_cards').select('card_id, quantity')
  if (error) throw error

  const cardsByRarity = await getCardsByRarity()
  const catalog: Record<string, PokemonCard> = {}
  for (const pool of Object.values(cardsByRarity)) {
    for (const card of pool) catalog[card.id] = card
  }

  const collection: Collection = {}
  for (const row of data ?? []) {
    const card = catalog[row.card_id]
    if (!card) continue
    collection[card.id] = { card, quantity: row.quantity }
  }
  return collection
}

export async function addCardsRemote(cardIds: string[]): Promise<void> {
  const { error } = await supabase.rpc('add_cards_to_collection', { p_card_ids: cardIds })
  if (error) throw error
}

export async function consumeTokenRemote(): Promise<PlayerState> {
  const { data, error } = await supabase.rpc('consume_token').single()
  if (error) throw error
  const row = data as { tokens_available: number; last_token_refill: string }
  return { tokensAvailable: row.tokens_available, lastTokenRefill: row.last_token_refill }
}
