import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ScoreCard } from '../src/components/ScoreCard'
import type { Decision } from '../src/types'

const mkDecision = (overrides: Partial<Decision> = {}): Decision => ({
  id: 'hash001',
  decision: 'Test decision',
  prediction: 'Test prediction',
  confidence: 3,
  createdAt: '2025-01-15T10:30:00.000Z',
  resolution: null,
  resolvedAt: null,
  ...overrides,
})

describe('ScoreCard', () => {
  it('renders without crash', () => {
    render(<ScoreCard decisions={[]} />)
  })

  it('shows "—" or 0% when no decisions have been resolved', () => {
    const decisions: Decision[] = [
      mkDecision({ resolution: null }),
    ]
    render(<ScoreCard decisions={decisions} />)
    // Should show "—" when nothing resolved
    expect(screen.getByText('—')).toBeInTheDocument()
  })

  it('shows correct percentage when decisions are resolved (e.g., 2 correct out of 3 resolved = 67%)', () => {
    const decisions: Decision[] = [
      mkDecision({ id: 'd1', resolution: 'correct', confidence: 3, resolvedAt: '2025-02-01T00:00:00Z' }),
      mkDecision({ id: 'd2', resolution: 'correct', confidence: 3, resolvedAt: '2025-02-01T00:00:00Z' }),
      mkDecision({ id: 'd3', resolution: 'incorrect', confidence: 3, resolvedAt: '2025-02-01T00:00:00Z' }),
    ]

    render(<ScoreCard decisions={decisions} />)

    // All same confidence so weighted == simple percentage: 2/3 = 67%
    expect(screen.getByText(/67%/)).toBeInTheDocument()
  })

  it('confidence-weighted score differs from simple percentage when confidence levels vary', () => {
    // 2 resolved: 1 correct (conf 5), 1 incorrect (conf 1)
    // Weighted: 5/(5+1) = 83%  vs simple: 1/2 = 50%
    const decisions: Decision[] = [
      mkDecision({ id: 'd1', resolution: 'correct', confidence: 5, resolvedAt: '2025-02-01T00:00:00Z' }),
      mkDecision({ id: 'd2', resolution: 'incorrect', confidence: 1, resolvedAt: '2025-02-01T00:00:00Z' }),
    ]

    render(<ScoreCard decisions={decisions} />)

    // Weighted accuracy should be 83% (not 50%)
    expect(screen.getByText(/83%/)).toBeInTheDocument()
    // Should NOT show 50%
    expect(screen.queryByText(/50%/)).not.toBeInTheDocument()
  })

  it('displays total resolved count and total committed count', () => {
    const decisions: Decision[] = [
      mkDecision({ id: 'd1', resolution: 'correct', resolvedAt: '2025-02-01T00:00:00Z' }),
      mkDecision({ id: 'd2', resolution: null }),
      mkDecision({ id: 'd3', resolution: null }),
    ]

    render(<ScoreCard decisions={decisions} />)

    expect(screen.getByText(/^1 resolved$/i)).toBeInTheDocument()
    expect(screen.getByText(/^3 committed$/i)).toBeInTheDocument()
  })
})
