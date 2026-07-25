// Regenerates src/data/set-cards.fr.json from the TCGdex API.
// Run with: node scripts/fetch-set-data.mjs
// TCGdex has no bulk endpoint that includes rarity, so each card must be
// fetched individually (with limited concurrency) and the result is cached
// as a static JSON file that the app imports directly.

import { writeFileSync } from 'node:fs'

const LANG = 'fr'
const SET_ID = 'sv03.5' // "151"
const CONCURRENCY = 15

async function fetchJson(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${url} -> ${res.status}`)
  return res.json()
}

async function main() {
  const set = await fetchJson(`https://api.tcgdex.net/v2/${LANG}/sets/${SET_ID}`)
  const summaries = set.cards
  console.log(`Set "${set.name}" — ${summaries.length} cards to fetch`)

  const results = new Array(summaries.length)
  let cursor = 0

  async function worker() {
    while (cursor < summaries.length) {
      const i = cursor++
      const { id } = summaries[i]
      const card = await fetchJson(`https://api.tcgdex.net/v2/${LANG}/cards/${id}`)
      results[i] = {
        id: card.id,
        localId: card.localId,
        name: card.name,
        rarity: card.rarity,
        category: card.category,
        image: card.image,
      }
      if (i % 20 === 0) console.log(`  ${i + 1}/${summaries.length}`)
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, worker))

  const withRarity = results.filter((c) => c.rarity)
  const rarityCounts = {}
  for (const c of withRarity) rarityCounts[c.rarity] = (rarityCounts[c.rarity] ?? 0) + 1
  console.log('Rarity breakdown:', rarityCounts)

  const output = {
    setId: SET_ID,
    setName: set.name,
    lang: LANG,
    logo: set.logo,
    symbol: set.symbol,
    officialCount: set.cardCount.official,
    cards: withRarity,
  }

  writeFileSync(
    new URL('../src/data/set-cards.fr.json', import.meta.url),
    JSON.stringify(output, null, 2),
  )
  console.log(`Wrote ${withRarity.length} cards to src/data/set-cards.fr.json`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
