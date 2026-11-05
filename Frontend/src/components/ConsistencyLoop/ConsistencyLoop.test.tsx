import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import ConsistencyLoop from './ConsistencyLoop'

const sectionAccessibleName = 'PLAN, BOOK, TRAINAND STAY CONSISTENT.'

const lifecycleSteps = [
  {
    title: 'Show Up',
    description: 'Attend your session and log your workout.',
  },
  {
    title: 'Get Your Free Plans',
    description: 'Get your workout and meal plans for free.',
  },
  {
    title: 'Track Your Progress',
    description: 'Build your activity history, track your progress, and improve your PQ Score.',
  },
  {
    title: 'Stay Accountable',
    description: 'Review your progress and work towards your goals.',
  },
  {
    title: 'Compete & Connect',
    description: 'Join challenges, celebrate milestones, and grow together.',
  },
  {
    title: 'Keep Growing',
    description: 'Get better support from trainers, your gym, and your community.',
  },
]

describe('ConsistencyLoop', () => {
  it('renders as a named section with its heading and supporting description', () => {
    render(<ConsistencyLoop />)

    expect(
      screen.getByRole('region', { name: sectionAccessibleName }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: sectionAccessibleName,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Book gym sessions, track your workouts, build consistency, and grow with your trainers and community — all in one place.',
      ),
    ).toBeInTheDocument()
  })

  it('renders each lifecycle step exactly once in the implemented order', () => {
    render(<ConsistencyLoop />)

    const steps = screen.getAllByRole('article')
    expect(steps).toHaveLength(lifecycleSteps.length)

    expect(
      steps.map((step) =>
        within(step).getByRole('heading', { level: 3 }).textContent,
      ),
    ).toEqual(lifecycleSteps.map(({ title }) => title))

    lifecycleSteps.forEach(({ title, description }, index) => {
      const step = steps[index]
      expect(within(step).getByRole('heading', { name: title })).toBeInTheDocument()
      expect(within(step).getByText(description)).toBeInTheDocument()
    })
  })

  it('renders the phone image with a meaningful accessible name', () => {
    render(<ConsistencyLoop />)

    const phone = screen.getByRole('img', {
      name: "PQ FIT mobile app showing a member's consistency score and workout history",
    })
    expect(phone).toHaveAttribute('src', expect.stringContaining('consistency-phone'))
  })

  it('exposes the decorative cycle arrows without adding them to the accessibility tree', () => {
    render(<ConsistencyLoop />)

    expect(screen.queryByRole('img', { name: /arrow/i })).not.toBeInTheDocument()
    expect(screen.getByRole('region', { name: sectionAccessibleName }))
      .toBeInTheDocument()
  })

  it('provides an accessible CTA link to Smart Booking', async () => {
    const user = userEvent.setup()
    render(<ConsistencyLoop />)

    const cta = screen.getByRole('link', { name: 'Explore Smart Booking' })
    expect(cta).toHaveAttribute('href', '#join')

    await user.click(cta)
    expect(window.location.hash).toBe('#join')
    window.history.replaceState({}, '', '/')
  })
})
