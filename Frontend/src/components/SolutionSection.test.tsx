import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SolutionSection } from './SolutionSection'

describe('SolutionSection', () => {
  it('renders the PQ Score heading within its section', () => {
    render(<SolutionSection />)

    const heading = screen.getByRole('heading', {
      level: 2,
      name: 'YOUR CONSISTENCY HAS A PQ SCORE',
    })
    expect(heading).toBeInTheDocument()
    expect(heading.closest('section')).toHaveAttribute('id', 'pq-score')
    expect(screen.getByText('The Solution')).toBeInTheDocument()
  })

  it('explains PQ Score and why consistency is measured', () => {
    render(<SolutionSection />)

    expect(
      screen.getByText(
        'Introducing PQ Score - Performance Quotient, a fitness progress score designed to make your consistency visible.',
      ),
    ).toBeInTheDocument()
  })

  it('renders the three displayed scores and their scale', () => {
    render(<SolutionSection />)

    for (const score of ['218', '442', '742']) {
      expect(screen.getByText(score)).toBeInTheDocument()
    }
    expect(screen.getAllByText('/1000')).toHaveLength(3)
  })

  it('renders each score-related feature explanation', () => {
    render(<SolutionSection />)

    for (const feature of [
      'Track your effort',
      'Build your streak',
      'Visualise your progress',
      'Stay accountable',
    ]) {
      expect(screen.getByText(feature)).toBeInTheDocument()
    }
  })

  it('provides a named CTA button and meaningful app image alternative text', () => {
    render(<SolutionSection />)

    expect(
      screen.getByRole('button', { name: 'Join The PQ FIT Movement' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'PQ FIT App Interface' })).toBeInTheDocument()
  })
})
