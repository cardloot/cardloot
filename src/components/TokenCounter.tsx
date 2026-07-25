import { useEffectiveTokens, formatCountdown, MAX_TOKENS } from '../lib/tokens'

interface TokenCounterProps {
  tokensAvailable: number
  lastTokenRefill: string
}

export default function TokenCounter({ tokensAvailable, lastTokenRefill }: TokenCounterProps) {
  const { tokens, nextRefillAt } = useEffectiveTokens(tokensAvailable, lastTokenRefill)

  return (
    <div className="flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-semibold text-slate-200">
      <span>
        ⚡ {tokens}/{MAX_TOKENS} boosters
      </span>
      {nextRefillAt && (
        <span className="text-slate-400">· prochain booster dans {formatCountdown(nextRefillAt)}</span>
      )}
    </div>
  )
}
