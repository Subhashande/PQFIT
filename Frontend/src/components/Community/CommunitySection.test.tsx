import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import CommunitySection from './CommunitySection'

const sectionName = 'YOUR CONSISTENCY HAS COMPANY.'

const featureTitles = [
  'Gym-level & regional leaderboards',
  'Weekly & monthly challenges',
  'Personal milestones & streak celebrations',
  'A connected network of participating gyms',
]

describe('CommunitySection', () => {
  it('renders as a named section with its label, heading, and supporting description', () => {
    render(<CommunitySection />)

    const section = screen.getByRole('region', { name: sectionName })
    expect(section).toBeInTheDocument()
    expect(within(section).getByText('Community')).toBeInTheDocument()
    expect(
      within(section).getByRole('heading', { level: 2, name: sectionName }),
    ).toBeInTheDocument()
    expect(
      within(section).getByText(
        'PQ FIT connects members through friendly competition, shared goals, community challenges, and gym-level leaderboards, creating an exclusive social media space just for gym-bros.',
      ),
    ).toBeInTheDocument()
  })

  it('renders all community feature cards with their implemented labels', () => {
    render(<CommunitySection />)

    const section = screen.getByRole('region', { name: sectionName })
    featureTitles.forEach((title) => {
      expect(within(section).getByText(title)).toBeInTheDocument()
    })
  })

  it('gives showcase images and member avatars meaningful accessible names while hiding the decorative background', () => {
    render(<CommunitySection />)

    const section = screen.getByRole('region', { name: sectionName })
    const images = within(section).getAllByRole('img')

    expect(images).toHaveLength(8)
    for (const name of [
      'Gym Leaderboard Card',
      'Weekly Challenge Card',
      'PQ FIT Progress Feed app screen',
      'Intra-City Challenge in Hyderabad: Gym A versus Gym B',
      '30 Day Streak Card',
      'Active PQ FIT member 1',
      'Active PQ FIT member 2',
      'Active PQ FIT member 3',
    ]) {
      expect(within(section).getByRole('img', { name })).toBeInTheDocument()
    }

    const decorativeBackground = within(section).getByAltText('')
    expect(decorativeBackground.parentElement).toHaveAttribute('aria-hidden', 'true')
  })

  it('provides an accessible community CTA link to the join section', async () => {
    const user = userEvent.setup()
    const initialUrl = window.location.href
    render(<CommunitySection />)

    const cta = screen.getByRole('link', { name: 'Find Your Fitness Community' })
    expect(cta).toHaveAttribute('href', '#join')

    await user.click(cta)
    expect(window.location.hash).toBe('#join')
    window.history.replaceState({}, '', initialUrl)
  })
})
