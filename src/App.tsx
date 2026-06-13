import { useEffect, useCallback } from 'react'
import { CommitForm } from './components/CommitForm'
import { DecisionList } from './components/DecisionList'
import { ScoreCard } from './components/ScoreCard'
import { useDecisions } from './hooks/useDecisions'
import type { CommitData, Resolution } from './types'

function trackEvent(event: string, props?: Record<string, unknown>): void {
  if (typeof window !== 'undefined' && window.aif?.track) {
    window.aif.track(event, props)
  }
}

export default function App() {
  const { decisions, addDecision, resolveDecision } = useDecisions()

  useEffect(() => {
    trackEvent('page_view', { path: window.location.pathname })
  }, [])

  const handleCommit = useCallback(
    (data: CommitData) => {
      const decision = addDecision(data)
      trackEvent('decision_committed', {
        hash: decision.id,
        confidence: decision.confidence,
      })
    },
    [addDecision],
  )

  const handleResolve = useCallback(
    (id: string, resolution: Resolution) => {
      resolveDecision(id, resolution)
      trackEvent('decision_resolved', { hash: id, resolution })
    },
    [resolveDecision],
  )

  const resolvedCount = decisions.filter((d) => d.resolution !== null).length

  // Track score view when there are resolved decisions
  useEffect(() => {
    if (resolvedCount > 0) {
      trackEvent('score_viewed', { resolved: resolvedCount, total: decisions.length })
    }
  }, [resolvedCount, decisions.length])

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Subtle radial glow at top */}
      <div
        className="fixed inset-x-0 top-0 h-[400px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 600px 200px at 50% 0%, rgba(239, 68, 68, 0.06), transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Terminal-style header bar */}
      <div className="border-b border-zinc-800/80 bg-zinc-900/40 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="w-3 h-3 rounded-full bg-brand-500/90 shadow-sm shadow-brand-500/30"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500/90 shadow-sm shadow-amber-500/20"></span>
            <span className="w-3 h-3 rounded-full bg-green-500/90 shadow-sm shadow-green-500/20"></span>
          </div>
          <span className="text-xs font-mono text-zinc-500 tracking-wide">
            gut.sh — ~/decisions
          </span>
          <span className="ml-auto text-[10px] font-mono text-zinc-700 hidden sm:inline">
            v1.0.0
          </span>
        </div>
      </div>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8 animate-fade-in">
        {/* H1 heading */}
        <header className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-none">
            <span className="text-brand-500 font-mono">gut</span>
            <span className="text-zinc-600 font-mono">.sh</span>
          </h1>
          <p className="text-base text-zinc-400 max-w-md leading-relaxed">
            Git for your gut — commit decisions, resolve predictions, measure your intuition.
          </p>
        </header>

        {/* Hero: Commit Form */}
        <section aria-label="Commit a decision" className="animate-slide-up">
          <CommitForm onSubmit={handleCommit} />
        </section>

        {/* Score Card */}
        <section aria-label="Accuracy score">
          <ScoreCard decisions={decisions} />
        </section>

        {/* Decision Log */}
        <section aria-label="Decision log">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-brand-500 font-mono text-sm">$</span>
            <h2 className="text-sm font-mono text-zinc-400 uppercase tracking-wider font-semibold">
              git log
            </h2>
            <span className="text-xs font-mono text-zinc-600 tabular-nums">
              ({decisions.length})
            </span>
            <div className="flex-1 border-t border-zinc-800/60 ml-2"></div>
          </div>
          <DecisionList decisions={decisions} onResolve={handleResolve} />
        </section>

        {/* Footer */}
        <footer className="pt-6 pb-10 text-center">
          <p className="text-xs font-mono text-zinc-600 leading-relaxed">
            Your decisions are stored locally. No cloud, no tracking beyond this page.
          </p>
        </footer>
      </main>
    </div>
  )
}
