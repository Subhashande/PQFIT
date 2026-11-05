import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import FinalSection from './FinalSection'

const sectionName =
  'YOUR FUTURE FITNESS SELF IS BUILT BY WHAT YOU DO TODAY.'

describe('FinalSection', () => {
  it('renders as a named section with its heading and supporting text', () => {
    render(<FinalSection />)

    const section = screen.getByRole('region', { name: sectionName })
    expect(section).toBeInTheDocument()
    expect(
      within(section).getByRole('heading', { level: 2, name: sectionName }),
    ).toBeInTheDocument()
    expect(within(section).getByText('Consistency Club')).toBeInTheDocument()
    expect(
      within(section).getByText(
        "You don't have to be the strongest person in the gym. You just have to begin—and keep showing up. PQ FIT helps you make consistency visible, progress measurable, and fitness more connected.",
      ),
    ).toBeInTheDocument()
    expect(
      within(section).getByText(/Start Small\. Stay Consistant\./),
    ).toBeInTheDocument()
    expect(within(section).getByText('Raise Your PQ.')).toBeInTheDocument()
  })

  it('renders both accessible CTA links with their implemented destinations', async () => {
    const user = userEvent.setup()
    const initialUrl = window.location.href
    render(<FinalSection />)

    const joinLink = screen.getByRole('link', { name: 'Join The PQ FIT Movement' })
    const ownerLink = screen.getByRole('link', { name: "I'm a Gym Owner" })
    expect(joinLink).toHaveAttribute('href', '#join')
    expect(ownerLink).toHaveAttribute('href', '#owner')

    await user.click(ownerLink)
    expect(window.location.hash).toBe('#owner')
    window.history.replaceState({}, '', initialUrl)
  })

  it('keeps the background image decorative and hidden from assistive technology', () => {
    render(<FinalSection />)

    const section = screen.getByRole('region', { name: sectionName })
    expect(within(section).queryByRole('img')).not.toBeInTheDocument()

    const decorativeImage = within(section).getByAltText('')
    expect(decorativeImage.parentElement).toHaveAttribute('aria-hidden', 'true')
  })
})
