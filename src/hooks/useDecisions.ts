import { useState, useEffect, useCallback } from 'react'
import type { Decision, CommitData, Resolution, UseDecisionsReturn } from '../types'
import { generateHash } from '../lib/hash'

const STORAGE_KEY = 'gut-sh-decisions'

function loadFromStorage(): Decision[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed as Decision[]
  } catch {
    return []
  }
}

function saveToStorage(decisions: Decision[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(decisions))
  } catch {
    // Storage full or unavailable — silently fail
  }
}

export function useDecisions(): UseDecisionsReturn {
  const [decisions, setDecisions] = useState<Decision[]>(() => loadFromStorage())

  useEffect(() => {
    saveToStorage(decisions)
  }, [decisions])

  const addDecision = useCallback(
    (data: CommitData): Decision => {
      const newDecision: Decision = {
        id: generateHash(),
        decision: data.decision,
        prediction: data.prediction,
        confidence: data.confidence,
        createdAt: new Date().toISOString(),
        resolution: null,
        resolvedAt: null,
      }

      setDecisions((prev) => [newDecision, ...prev])
      return newDecision
    },
    [],
  )

  const resolveDecision = useCallback((id: string, resolution: Resolution): void => {
    setDecisions((prev) =>
      prev.map((d) =>
        d.id === id
          ? { ...d, resolution, resolvedAt: new Date().toISOString() }
          : d,
      ),
    )
  }, [])

  return { decisions, addDecision, resolveDecision }
}
