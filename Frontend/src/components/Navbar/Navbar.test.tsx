import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Navbar from './Navbar'

const primaryLinks = [
  ['Members', '#community'],
  ['Trainers', '#network'],
  ['For Gyms', '#network'],
  ['How It Works', '#consistency-loop'],
  ['About', '#network'],
] as const

describe('Navbar', () => {
  it('renders the header, PQ FIT brand, and primary navigation', () => {
    render(<Navbar />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'PQ FIT home' })).toBeVisible()
    expect(screen.getByText('PQFIT')).toBeVisible()

    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' })
    for (const [label] of primaryLinks) {
      expect(within(navigation).getByRole('link', { name: label })).toBeVisible()
    }
  })

  it('provides internal destinations for the brand and primary navigation links', () => {
    render(<Navbar />)

    expect(screen.getByRole('link', { name: 'PQ FIT home' })).toHaveAttribute('href', '/')

    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' })
    primaryLinks.forEach(([label, href]) => {
      expect(within(navigation).getByRole('link', { name: label })).toHaveAttribute(
        'href',
        href,
      )
    })
    for (const link of within(navigation).getAllByRole('link')) {
      expect(link).not.toHaveAttribute('target', '_blank')
    }
  })

  it('renders the Log In link and Join the Club call to action', () => {
    render(<Navbar />)

    expect(screen.getByRole('link', { name: 'Log In' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Join the Club' })).toHaveAttribute('href', '/')
  })

  it('exposes an accessible mobile menu button and starts with the menu closed', () => {
    render(<Navbar />)

    const menuButton = screen.getByLabelText('Open menu')
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    expect(menuButton).toHaveAttribute('aria-controls', 'pq-mobile-nav')
    expect(screen.queryByLabelText('Mobile navigation')).not.toBeInTheDocument()
  })

  it('opens and closes the mobile navigation with the menu button', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const openButton = screen.getByLabelText('Open menu')
    openButton.style.display = 'flex'
    await user.click(openButton)

    const closeButton = screen.getByLabelText('Close menu')
    closeButton.style.display = 'flex'
    expect(closeButton).toHaveAttribute('aria-expanded', 'true')
    const mobileNavigation = screen.getByLabelText('Mobile navigation')
    mobileNavigation.style.display = 'block'
    if (mobileNavigation.parentElement) {
      mobileNavigation.parentElement.style.display = 'block'
    }
    expect(mobileNavigation).toBeInTheDocument()

    await user.click(closeButton)

    expect(screen.getByLabelText('Open menu')).toHaveAttribute('aria-expanded', 'false')
    await waitFor(() => {
      expect(mobileNavigation).not.toBeInTheDocument()
    })
  })

  it('uses internal destinations for the mobile links and closes the menu after selection', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const openButton = screen.getByLabelText('Open menu')
    openButton.style.display = 'flex'
    await user.click(openButton)

    const mobileNavigation = screen.getByLabelText('Mobile navigation')
    mobileNavigation.style.display = 'block'
    if (mobileNavigation.parentElement) {
      mobileNavigation.parentElement.style.display = 'block'
    }
    primaryLinks.forEach(([label, href]) => {
      expect(within(mobileNavigation).getByRole('link', { name: label })).toHaveAttribute(
        'href',
        href,
      )
    })

    const trainersLink = within(mobileNavigation).getByRole('link', { name: 'Trainers' })
    expect(trainersLink).toHaveAttribute('href', '#network')

    trainersLink.addEventListener('click', (event) => event.preventDefault(), { once: true })
    await user.click(trainersLink)

    expect(screen.getByLabelText('Open menu')).toHaveAttribute('aria-expanded', 'false')
    await waitFor(() => {
      expect(mobileNavigation).not.toBeInTheDocument()
    })
  })
})
