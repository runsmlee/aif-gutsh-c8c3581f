// Type definitions for gut.sh

export type Confidence = 1 | 2 | 3 | 4 | 5

export type Resolution = 'correct' | 'incorrect' | 'partial'

export interface Decision {
  id: string
  decision: string
  prediction: string
  confidence: Confidence
  createdAt: string
  resolution: Resolution | null
  resolvedAt: string | null
}

export interface CommitData {
  decision: string
  prediction: string
  confidence: Confidence
}

export interface UseDecisionsReturn {
  decisions: Decision[]
  addDecision: (data: CommitData) => Decision
  resolveDecision: (id: string, resolution: Resolution) => void
}
