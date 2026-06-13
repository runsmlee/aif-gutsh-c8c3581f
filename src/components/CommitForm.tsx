import { useState, useCallback, useRef, useEffect } from 'react'
import type { CommitData, Confidence } from '../types'

interface CommitFormProps {
  onSubmit: (data: CommitData) => void
}

export function CommitForm({ onSubmit }: CommitFormProps) {
  const [decision, setDecision] = useState('')
  const [prediction, setPrediction] = useState('')
  const [confidence, setConfidence] = useState<Confidence>(3)
  const [errors, setErrors] = useState<{ decision?: string; prediction?: string }>({})

  const decisionRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    // Auto-focus the decision textarea on mount
    decisionRef.current?.focus()
  }, [])

  const validate = useCallback(() => {
    const newErrors: { decision?: string; prediction?: string } = {}
    if (!decision.trim()) {
      newErrors.decision = 'Decision is required'
    }
    if (!prediction.trim()) {
      newErrors.prediction = 'Prediction is required'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }, [decision, prediction])

  const handleSubmit = useCallback(() => {
    if (!validate()) return
    onSubmit({
      decision: decision.trim(),
      prediction: prediction.trim(),
      confidence,
    })
    // Reset form
    setDecision('')
    setPrediction('')
    setConfidence(3)
    setErrors({})
    // Re-focus for next entry
    decisionRef.current?.focus()
  }, [decision, prediction, confidence, onSubmit, validate])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault()
        handleSubmit()
      }
    },
    [handleSubmit],
  )

  const isValid = decision.trim().length > 0 && prediction.trim().length > 0

  return (
    <div className="terminal-card p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-5">
        <span className="text-brand-500 font-mono text-sm font-bold">
          $
        </span>
        <span className="text-zinc-400 font-mono text-sm tracking-wide">git commit</span>
        <span className="ml-auto text-[10px] font-mono text-zinc-700 uppercase tracking-wider">
          New Entry
        </span>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          handleSubmit()
        }}
        className="space-y-5"
      >
        {/* Decision textarea */}
        <div>
          <label
            htmlFor="decision"
            className="block text-xs font-mono text-zinc-400 mb-2 uppercase tracking-wider font-medium"
          >
            Decision
          </label>
          <textarea
            id="decision"
            ref={decisionRef}
            value={decision}
            onChange={(e) => {
              setDecision(e.target.value)
              if (errors.decision) setErrors((p) => ({ ...p, decision: undefined }))
            }}
            onKeyDown={handleKeyDown}
            placeholder="What did you decide?"
            rows={2}
            className="terminal-input w-full resize-none font-mono leading-relaxed"
            aria-label="Decision"
            aria-invalid={!!errors.decision}
          />
          {errors.decision && (
            <p className="mt-1.5 text-xs text-brand-400 font-mono flex items-center gap-1" role="alert">
              <span aria-hidden="true">⚠</span> {errors.decision}
            </p>
          )}
        </div>

        {/* Prediction input */}
        <div>
          <label
            htmlFor="prediction"
            className="block text-xs font-mono text-zinc-400 mb-2 uppercase tracking-wider font-medium"
          >
            Prediction
          </label>
          <input
            id="prediction"
            type="text"
            value={prediction}
            onChange={(e) => {
              setPrediction(e.target.value)
              if (errors.prediction) setErrors((p) => ({ ...p, prediction: undefined }))
            }}
            onKeyDown={handleKeyDown}
            placeholder="What do you predict will happen?"
            className="terminal-input w-full font-mono leading-relaxed"
            aria-label="Prediction"
            aria-invalid={!!errors.prediction}
          />
          {errors.prediction && (
            <p className="mt-1.5 text-xs text-brand-400 font-mono flex items-center gap-1" role="alert">
              <span aria-hidden="true">⚠</span> {errors.prediction}
            </p>
          )}
        </div>

        {/* Confidence selector + Commit button */}
        <div className="flex flex-col sm:flex-row sm:items-end gap-3">
          <div className="flex-1">
            <label
              htmlFor="confidence"
              className="block text-xs font-mono text-zinc-400 mb-2 uppercase tracking-wider font-medium"
            >
              Confidence
            </label>
            <select
              id="confidence"
              value={confidence}
              onChange={(e) => setConfidence(Number(e.target.value) as Confidence)}
              className="terminal-input w-full font-mono cursor-pointer appearance-none bg-no-repeat"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12' fill='none'%3E%3Cpath d='M3 4.5L6 7.5L9 4.5' stroke='%2371717a' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
                backgroundPosition: 'right 0.75rem center',
                backgroundSize: '12px',
                paddingRight: '2.25rem',
              }}
              aria-label="Confidence"
            >
              <option value={1}>1 — Barely a gut feeling</option>
              <option value={2}>2 — Leaning this way</option>
              <option value={3}>3 — Neutral / coin flip</option>
              <option value={4}>4 — Fairly confident</option>
              <option value={5}>5 — All-in conviction</option>
            </select>
          </div>

          <button
            type="submit"
            aria-disabled={!isValid}
            className="
              px-6 py-2.5 rounded-lg font-mono text-sm font-semibold
              bg-brand-500 text-white shadow-sm shadow-brand-500/25
              hover:bg-brand-600 hover:shadow-md hover:shadow-brand-500/30
              active:bg-brand-700 active:scale-[0.98]
              aria-disabled:bg-zinc-800 aria-disabled:text-zinc-600 aria-disabled:cursor-not-allowed aria-disabled:shadow-none
              transition-all duration-200 min-h-[44px]
              flex items-center justify-center gap-2 whitespace-nowrap
            "
            aria-label="Commit"
          >
            <span className="text-[10px] opacity-60 font-normal" aria-hidden="true">⌘↵</span>
            Commit
          </button>
        </div>
      </form>
    </div>
  )
}
