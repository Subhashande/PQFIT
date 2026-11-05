import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import NetworkSection from './NetworkSection'

const sectionName = 'ONE PLATFORM FOR EVERY GYM NEED.'

describe('NetworkSection', () => {
  it('renders as a named section with its label, heading, and supporting descriptions', () => {
    render(<NetworkSection />)

    const section = screen.getByRole('region', { name: sectionName })
    expect(section).toBeInTheDocument()
    expect(within(section).getByText('The Vision')).toBeInTheDocument()
    expect(
      within(section).getByRole('heading', { level: 2, name: sectionName }),
    ).toBeInTheDocument()
    expect(
      within(section).getByText(
        'From one workout to a network of stronger communities.',
      ),
    ).toBeInTheDocument()
    expect(
      within(section).getByText(
        'Members build consistency, trainers guide progress, and gym owners grow stronger businesses — all connected on one platform.',
      ),
    ).toBeInTheDocument()
    expect(
      within(section).getByText('Not just another fitness app.'),
    ).toBeInTheDocument()
    expect(within(section).getByText('A consistency network.')).toBeInTheDocument()
  })

  it('exposes the combined network infographic as a meaningful, accessible image', () => {
    render(<NetworkSection />)

    const section = screen.getByRole('region', { name: sectionName })
    const infographic = within(section).getByRole('img', {
      name: 'PQ FIT Network Infographic',
    })

    expect(infographic).toBeInTheDocument()
    expect(infographic).toHaveAttribute(
      'src',
      expect.stringContaining('Network%20Infographic.png'),
    )
    expect(within(section).getAllByRole('img')).toHaveLength(1)
  })

  it('renders each of the four feature items with its complete label', () => {
    render(<NetworkSection />)

    const section = screen.getByRole('region', { name: sectionName })
    for (const label of [
      /Personal\s+Consistency/,
      /Expert\s+Coaching/,
      /Gym\s+Growth/,
      /Connected\s+Communities/,
    ]) {
      expect(within(section).getByText(label)).toBeInTheDocument()
    }
  })

  it('provides an accessible CTA link to the bring-gym section', async () => {
    const user = userEvent.setup()
    const initialUrl = window.location.href
    render(<NetworkSection />)

    const cta = screen.getByRole('link', { name: 'Bring Your Gym to PQ FIT' })
    expect(cta).toHaveAttribute('href', '#bring-gym')

    await user.click(cta)
    expect(window.location.hash).toBe('#bring-gym')
    window.history.replaceState({}, '', initialUrl)
  })
})
