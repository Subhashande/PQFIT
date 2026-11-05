import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Hero from './Hero'

describe('Hero', () => {
  it('renders as a named section with its main heading', () => {
    render(<Hero />)

    const heading = screen.getByRole('heading', { level: 1, name: 'SHOW UP LEVEL UP' })
    expect(heading).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'SHOW UP LEVEL UP' })).toBeInTheDocument()
  })

  it('shows the Consistency Club label and supporting description', () => {
    render(<Hero />)

    expect(screen.getByText('P Q F I T — C O N S I S T E N C Y C L U B')).toBeInTheDocument()
    expect(
      screen.getByText(
        'Your fitness journey, your performance, your community. Build consistency and make every workout count.',
      ),
    ).toBeInTheDocument()
  })

  it('renders both CTA links with distinct accessible names and internal destinations', () => {
    render(<Hero />)

    const joinLink = screen.getByRole('link', { name: 'Join the Club' })
    const exploreLink = screen.getByRole('link', { name: 'Explore PQ FIT' })

    expect(joinLink).toHaveAttribute('href', '/')
    expect(exploreLink).toHaveAttribute('href', '/')
    expect(screen.getAllByRole('link')).toHaveLength(2)
  })

  it('keeps decorative background and athlete imagery out of the accessibility tree', () => {
    render(<Hero />)

    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('exposes the right-side consistency message to screen readers', () => {
    render(<Hero />)

    const region = screen.getByRole('region', { name: 'SHOW UP LEVEL UP' })
    expect(within(region).getByText('STAY')).toBeInTheDocument()
    expect(within(region).getByText('CONSISTENT.')).toBeInTheDocument()
    expect(within(region).getByText('A STRONGER')).toBeInTheDocument()
    expect(within(region).getByText('VERSION OF YOU')).toBeInTheDocument()
  })
})
