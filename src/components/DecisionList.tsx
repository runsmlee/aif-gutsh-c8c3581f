import type { Decision, Resolution } from '../types'

interface DecisionListProps {
  decisions: Decision[]
  onResolve: (id: string, resolution: Resolution) => void
}

const confidenceLabels: Record<number, string> = {
  1: '1',
  2: '2',
  3: '3',
  4: '4',
  5: '5',
}

const resolutionBadgeClass: Record<Resolution, string> = {
  correct: 'bg-green-500/10 text-green-400 border-green-500/25',
  incorrect: 'bg-brand-500/10 text-brand-400 border-brand-500/25',
  partial: 'bg-amber-500/10 text-amber-400 border-amber-500/25',
}

const resolutionIcon: Record<Resolution, string> = {
  correct: '✓',
  incorrect: '✗',
  partial: '◐',
}

const resolutionLabel: Record<Resolution, string> = {
  correct: 'Correct',
  incorrect: 'Incorrect',
  partial: 'Partial',
}

function formatTimestamp(iso: string): string {
  const date = new Date(iso)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  return `${year}-${month}-${day} ${hours}:${minutes}`
}

export function DecisionList({ decisions, onResolve }: DecisionListProps) {
  if (decisions.length === 0) {
    return (
      <div className="terminal-card p-8 sm:p-10 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-zinc-800/80 mb-4" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 12H16M12 8V16" stroke="#52525b" strokeWidth="1.5" strokeLinecap="round"/>
            <circle cx="12" cy="12" r="9" stroke="#3f3f46" strokeWidth="1.5" strokeDasharray="2 3"/>
          </svg>
        </div>
        <p className="text-zinc-400 font-mono text-sm font-medium">
          No commits yet
        </p>
        <p className="text-zinc-600 font-mono text-xs mt-1.5 leading-relaxed">
          Your decision log is empty.
          <br />
          Make your first commit above to start tracking.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {decisions.map((decision, index) => (
        <div
          key={decision.id}
          className="terminal-card-interactive p-4 sm:p-5 animate-slide-up"
          style={{ animationDelay: `${Math.min(index * 40, 200)}ms` }}
        >
          {/* Hash + Timestamp row */}
          <div className="flex items-center gap-3 mb-2.5 flex-wrap">
            <code className="commit-hash">
              <span className="text-zinc-600">commit </span>
              <span className="font-semibold">{decision.id}</span>
            </code>
            <span className="text-zinc-600 text-xs font-mono tabular-nums">
              {formatTimestamp(decision.createdAt)}
            </span>
            <span
              className="
                ml-auto inline-flex items-center gap-1 px-2 py-0.5 rounded-md
                text-xs font-mono border font-medium tabular-nums
                bg-zinc-800/60 text-zinc-400 border-zinc-700/60
              "
              title={`Confidence: ${decision.confidence}/5`}
            >
              conf {confidenceLabels[decision.confidence]}/5
            </span>
          </div>

          {/* Decision text */}
          <p className="text-zinc-100 text-sm leading-relaxed mb-1">
            {decision.decision}
          </p>

          {/* Prediction */}
          <p className="text-zinc-400 text-sm italic leading-relaxed">
            <span className="text-zinc-600 not-italic font-mono text-xs mr-1.5 font-medium">
              pred:
            </span>
            {decision.prediction}
          </p>

          {/* Resolution area */}
          {decision.resolution ? (
            <div className="mt-3.5 pt-3.5 border-t border-zinc-800/80">
              <span
                className={`
                  inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md
                  text-xs font-mono border font-medium
                  ${resolutionBadgeClass[decision.resolution]}
                `}
              >
                <span aria-hidden="true">{resolutionIcon[decision.resolution]}</span>
                Resolved: {resolutionLabel[decision.resolution]}
              </span>
            </div>
          ) : (
            <div className="mt-3.5 pt-3.5 border-t border-zinc-800/80 flex gap-2 flex-wrap">
              <button
                onClick={() => onResolve(decision.id, 'correct')}
                className="btn-resolve bg-green-500/10 text-green-400 border-green-500/25 hover:bg-green-500/20 hover:border-green-500/40"
              >
                <span>✓</span> Correct
              </button>
              <button
                onClick={() => onResolve(decision.id, 'incorrect')}
                className="btn-resolve bg-brand-500/10 text-brand-400 border-brand-500/25 hover:bg-brand-500/20 hover:border-brand-500/40"
              >
                <span>✗</span> Incorrect
              </button>
              <button
                onClick={() => onResolve(decision.id, 'partial')}
                className="btn-resolve bg-amber-500/10 text-amber-400 border-amber-500/25 hover:bg-amber-500/20 hover:border-amber-500/40"
              >
                <span>◐</span> Partial
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
