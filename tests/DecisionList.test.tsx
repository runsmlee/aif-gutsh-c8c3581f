import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DecisionList } from '../src/components/DecisionList'
import type { Decision } from '../src/types'

const mockDecision = (overrides: Partial<Decision> = {}): Decision => ({
  id: 'a3f9b2c',
  decision: 'Hire senior engineer without interview',
  prediction: 'They stay 12+ months',
  confidence: 4,
  createdAt: '2025-01-15T10:30:00.000Z',
  resolution: null,
  resolvedAt: null,
  ...overrides,
})

describe('DecisionList', () => {
  it('renders without crash', () => {
    render(<DecisionList decisions={[]} onResolve={vi.fn()} />)
  })

  it('displays "No commits yet" when empty', () => {
    render(<DecisionList decisions={[]} onResolve={vi.fn()} />)
    expect(screen.getByText(/no commits yet/i)).toBeInTheDocument()
  })

  it('renders a list item for each decision with hash, timestamp, decision text, prediction, and confidence badge', () => {
    const decisions: Decision[] = [
      mockDecision({
        id: 'abc1234',
        decision: 'Ship v2 now',
        prediction: 'Users will love it',
        confidence: 5,
        createdAt: '2025-06-01T12:00:00.000Z',
      }),
    ]

    render(<DecisionList decisions={decisions} onResolve={vi.fn()} />)

    expect(screen.getByText('abc1234')).toBeInTheDocument()
    expect(screen.getByText('Ship v2 now')).toBeInTheDocument()
    expect(screen.getByText('Users will love it')).toBeInTheDocument()
    expect(screen.getByText(/conf\s+5\/5/i)).toBeInTheDocument() // confidence badge
  })

  it('unresolved decisions show three resolve buttons (Correct / Incorrect / Partial)', () => {
    const decisions: Decision[] = [mockDecision({ resolution: null })]

    render(<DecisionList decisions={decisions} onResolve={vi.fn()} />)

    expect(screen.getByRole('button', { name: /✓\s*correct/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /✗\s*incorrect/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /◐\s*partial/i })).toBeInTheDocument()
  })

  it('resolved decisions show their resolution status badge instead of resolve buttons', () => {
    const decisions: Decision[] = [
      mockDecision({ resolution: 'correct', resolvedAt: '2025-07-01T10:00:00.000Z' }),
    ]

    render(<DecisionList decisions={decisions} onResolve={vi.fn()} />)

    // Resolution status badge visible
    expect(screen.getByText(/resolved: correct/i)).toBeInTheDocument()
    // Resolve buttons NOT visible
    expect(screen.queryByRole('button', { name: /✓\s*correct/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /✗\s*incorrect/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /◐\s*partial/i })).not.toBeInTheDocument()
  })

  it('clicking Correct on an unresolved decision calls onResolve with decision id and "correct"', async () => {
    const user = userEvent.setup()
    const handleResolve = vi.fn()
    const decisions: Decision[] = [
      mockDecision({ id: 'xyz9999', resolution: null }),
    ]

    render(<DecisionList decisions={decisions} onResolve={handleResolve} />)

    await user.click(screen.getByRole('button', { name: /✓\s*correct/i }))

    expect(handleResolve).toHaveBeenCalledTimes(1)
    expect(handleResolve).toHaveBeenCalledWith('xyz9999', 'correct')
  })
})
