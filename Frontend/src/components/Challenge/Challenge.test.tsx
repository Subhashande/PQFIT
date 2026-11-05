import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Challenge from './Challenge'

describe('Challenge', () => {
  it('renders the named Challenge section and label', () => {
    render(<Challenge />)

    expect(screen.getByRole('region', { name: /starting is easy/i })).toBeInTheDocument()
    expect(screen.getByText('T H E C H A L L E N G E')).toBeInTheDocument()
  })

  it('renders the main heading and supporting description', () => {
    render(<Challenge />)

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'STARTING IS EASY. STAYING CONSISTENT IS HARD.',
      }),
    ).toBeInTheDocument()
    expect(screen.getByText('Motivation comes and goes.')).toBeInTheDocument()
    expect(screen.getByText('Consistency is what moves you forward.')).toBeInTheDocument()
  })

  it('renders the See the Difference link with its PQ Score destination', () => {
    render(<Challenge />)

    const cta = screen.getByRole('link', { name: 'See the Difference' })
    expect(cta).toHaveAttribute('href', '#pq-score')
    expect(screen.getAllByRole('link', { name: 'See the Difference' })).toHaveLength(1)
  })

  it('renders each statistic with its corresponding description', () => {
    render(<Challenge />)

    const section = screen.getByRole('region', { name: /starting is easy/i })
    for (const [value, label] of [
      ['70%', 'Start strong'],
      ['ONLY 10%', 'Stay consistent'],
      ['CONSISTENCY', 'Creates real results'],
    ]) {
      expect(within(section).getByText(value)).toBeInTheDocument()
      expect(within(section).getByText(label)).toBeInTheDocument()
    }
  })

  it('keeps the background visual decorative and content available with motion wrappers', () => {
    render(<Challenge />)

    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /starting is easy/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'See the Difference' })).toBeInTheDocument()
    expect(screen.getByText('70%')).toBeInTheDocument()
  })
})
