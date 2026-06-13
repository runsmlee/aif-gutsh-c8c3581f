import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CommitForm } from '../src/components/CommitForm'
import type { CommitData } from '../src/types'

describe('CommitForm', () => {
  it('renders without crash', () => {
    render(<CommitForm onSubmit={vi.fn()} />)
    expect(screen.getByRole('button', { name: /commit/i })).toBeInTheDocument()
  })

  it('shows decision textarea, prediction input, and confidence selector (1–5)', () => {
    render(<CommitForm onSubmit={vi.fn()} />)
    expect(screen.getByLabelText(/decision/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/prediction/i)).toBeInTheDocument()
    // Confidence selector with 5 options
    const confidence = screen.getByLabelText(/confidence/i)
    expect(confidence).toBeInTheDocument()
    const options = confidence.querySelectorAll('option')
    expect(options).toHaveLength(5)
  })

  it('typing a decision + prediction + confidence and clicking Commit calls onSubmit with correct data shape', async () => {
    const user = userEvent.setup()
    const handleSubmit = vi.fn()
    render(<CommitForm onSubmit={handleSubmit} />)

    await user.type(screen.getByLabelText(/decision/i), 'Hire senior engineer without interview')
    await user.type(screen.getByLabelText(/prediction/i), 'They stay 12+ months')
    await user.selectOptions(screen.getByLabelText(/confidence/i), '4')
    await user.click(screen.getByRole('button', { name: /commit/i }))

    expect(handleSubmit).toHaveBeenCalledTimes(1)
    const submitted: CommitData = handleSubmit.mock.calls[0][0]
    expect(submitted.decision).toBe('Hire senior engineer without interview')
    expect(submitted.prediction).toBe('They stay 12+ months')
    expect(submitted.confidence).toBe(4)
  })

  it('empty decision text shows validation message and blocks submit', async () => {
    const user = userEvent.setup()
    const handleSubmit = vi.fn()
    render(<CommitForm onSubmit={handleSubmit} />)

    await user.type(screen.getByLabelText(/prediction/i), 'Something will happen')
    await user.click(screen.getByRole('button', { name: /commit/i }))

    expect(handleSubmit).not.toHaveBeenCalled()
    expect(screen.getByText(/decision is required/i)).toBeInTheDocument()
  })

  it('empty prediction text shows validation message and blocks submit', async () => {
    const user = userEvent.setup()
    const handleSubmit = vi.fn()
    render(<CommitForm onSubmit={handleSubmit} />)

    await user.type(screen.getByLabelText(/decision/i), 'Ship the feature')
    await user.click(screen.getByRole('button', { name: /commit/i }))

    expect(handleSubmit).not.toHaveBeenCalled()
    expect(screen.getByText(/prediction is required/i)).toBeInTheDocument()
  })

  it('confidence defaults to 3 (neutral)', () => {
    render(<CommitForm onSubmit={vi.fn()} />)
    const confidence = screen.getByLabelText(/confidence/i) as HTMLSelectElement
    expect(confidence.value).toBe('3')
  })

  it('Cmd/Ctrl+Enter triggers commit when form is valid', async () => {
    const user = userEvent.setup()
    const handleSubmit = vi.fn()
    render(<CommitForm onSubmit={handleSubmit} />)

    await user.type(screen.getByLabelText(/decision/i), 'Pivot to enterprise')
    await user.type(screen.getByLabelText(/prediction/i), 'ARR doubles in 6 months')

    // Focus on a form element, then fire Cmd+Enter
    const textarea = screen.getByLabelText(/decision/i)
    await user.click(textarea)
    fireEvent.keyDown(textarea, { key: 'Enter', metaKey: true })

    expect(handleSubmit).toHaveBeenCalledTimes(1)
    const submitted: CommitData = handleSubmit.mock.calls[0][0]
    expect(submitted.decision).toBe('Pivot to enterprise')
    expect(submitted.prediction).toBe('ARR doubles in 6 months')
    expect(submitted.confidence).toBe(3)
  })

  it('commit button does not submit when decision or prediction is empty', async () => {
    const user = userEvent.setup()
    const handleSubmit = vi.fn()
    render(<CommitForm onSubmit={handleSubmit} />)

    // Try to submit with empty fields
    await user.click(screen.getByRole('button', { name: /commit/i }))
    expect(handleSubmit).not.toHaveBeenCalled()
  })
})
