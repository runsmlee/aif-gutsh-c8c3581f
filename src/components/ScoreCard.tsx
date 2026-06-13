import { useMemo } from 'react'
import type { Decision } from '../types'

interface ScoreCardProps {
  decisions: Decision[]
}

/**
 * Calculates confidence-weighted accuracy score.
 *
 * Formula:
 * - Each resolved decision contributes its confidence to the total weight.
 * - Correct: full confidence points earned.
 * - Partial: half confidence points earned.
 * - Incorrect: zero points earned.
 * - Score = earned / total * 100
 *
 * This means a high-confidence correct call is worth more than a
 * low-confidence one, and being wrong on a high-confidence call
 * hurts your score more.
 */
function calculateScore(decisions: Decision[]): {
  percentage: number | null
  resolvedCount: number
  totalCount: number
} {
  const resolved = decisions.filter((d) => d.resolution !== null)
  const resolvedCount = resolved.length
  const totalCount = decisions.length

  if (resolvedCount === 0) {
    return { percentage: null, resolvedCount, totalCount }
  }

  let earned = 0
  let totalWeight = 0

  for (const d of resolved) {
    totalWeight += d.confidence
    if (d.resolution === 'correct') {
      earned += d.confidence
    } else if (d.resolution === 'partial') {
      earned += d.confidence * 0.5
    }
    // incorrect contributes 0 to earned
  }

  const percentage = totalWeight > 0 ? (earned / totalWeight) * 100 : 0
  return {
    percentage: Math.round(percentage),
    resolvedCount,
    totalCount,
  }
}

export function ScoreCard({ decisions }: ScoreCardProps) {
  const { percentage, resolvedCount, totalCount } = useMemo(
    () => calculateScore(decisions),
    [decisions],
  )

  const displayScore = percentage === null ? '—' : `${percentage}%`

  // Color based on score
  const scoreColor =
    percentage === null
      ? 'text-zinc-600'
      : percentage >= 70
        ? 'text-green-400'
        : percentage >= 50
          ? 'text-amber-400'
          : 'text-brand-400'

  // Progress bar color
  const barColor =
    percentage === null
      ? 'bg-zinc-800'
      : percentage >= 70
        ? 'bg-green-500/70'
        : percentage >= 50
          ? 'bg-amber-500/70'
          : 'bg-brand-500/70'

  const barGlow =
    percentage === null
      ? ''
      : percentage >= 70
        ? 'shadow-[0_0_8px_rgba(34,197,94,0.3)]'
        : percentage >= 50
          ? 'shadow-[0_0_8px_rgba(245,158,11,0.3)]'
          : 'shadow-[0_0_8px_rgba(239,68,68,0.3)]'

  return (
    <div className="terminal-card p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        {/* Score */}
        <div>
          <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5 font-medium">
            Accuracy Score
          </div>
          <div className={`text-4xl sm:text-5xl font-mono font-bold tabular-nums leading-none ${scoreColor} transition-colors duration-300`}>
            {displayScore}
          </div>
        </div>

        {/* Stats */}
        <div className="text-right space-y-0.5">
          <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5 font-medium">
            Track Record
          </div>
          <div className="text-sm font-mono text-zinc-300 tabular-nums">
            {resolvedCount} resolved
          </div>
          <div className="text-sm font-mono text-zinc-300 tabular-nums">
            {totalCount} committed
          </div>
        </div>
      </div>

      {/* Progress bar */}
      {percentage !== null && (
        <div className="mt-4">
          <div className="h-1.5 bg-zinc-800/80 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out ${barColor} ${barGlow}`}
              style={{ width: `${percentage}%` }}
              role="progressbar"
              aria-valuenow={percentage}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Accuracy score"
            />
          </div>
        </div>
      )}

      {/* Explanation */}
      {resolvedCount > 0 && (
        <p className="mt-4 pt-3.5 border-t border-zinc-800/80 text-xs text-zinc-500 font-mono leading-relaxed">
          Confidence-weighted score across {resolvedCount} resolved{' '}
          {resolvedCount === 1 ? 'decision' : 'decisions'}
        </p>
      )}
    </div>
  )
}
