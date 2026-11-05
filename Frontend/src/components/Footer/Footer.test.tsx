import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Footer from './Footer'

describe('Footer', () => {
  it('renders a footer landmark with an accessible PQ FIT home link and branding', () => {
    render(<Footer />)

    const footer = screen.getByRole('contentinfo')
    expect(footer).toBeInTheDocument()

    const homeLink = within(footer).getByRole('link', { name: 'PQ FIT Home' })
    expect(homeLink).toHaveAttribute('href', '/')
    expect(within(homeLink).getByText('PQ')).toBeInTheDocument()
    expect(within(homeLink).getByText('FIT')).toBeInTheDocument()

    const logo = within(homeLink).getByAltText('')
    expect(logo).toBeInTheDocument()
    expect(logo).toHaveAttribute('src', expect.stringContaining('logo-mark'))
  })

  it('renders all implemented navigation links with their fragment destinations', () => {
    render(<Footer />)

    const footer = screen.getByRole('contentinfo')
    const expectedLinks = [
      ['Contact Us', '#contact', 1],
      ['Changelog', '#changelog', 2],
      ['Pricing', '#pricing', 2],
      ['About', '#about', 2],
      ['Privacy Policy', '#privacy', 2],
      ['Terms & Conditions', '#terms', 1],
      ['Docs', '#docs', 1],
      ['System Status', '#status', 1],
      ['Contact', '#contact', 1],
      ['Terms of Use', '#terms', 1],
    ] as const

    expectedLinks.forEach(([name, href, count]) => {
      const links = within(footer).getAllByRole('link', { name })
      expect(links).toHaveLength(count)
      links.forEach((link) => expect(link).toHaveAttribute('href', href))
    })
  })

  it('provides named social links with the implemented fragment destinations', () => {
    render(<Footer />)

    const footer = screen.getByRole('contentinfo')
    const socialLinks = [
      ['YouTube', '#youtube'],
      ['Facebook', '#facebook'],
      ['Instagram', '#instagram'],
      ['LinkedIn', '#linkedin'],
    ] as const

    socialLinks.forEach(([name, href]) => {
      expect(within(footer).getByRole('link', { name })).toHaveAttribute('href', href)
    })
  })

  it('renders the copyright notice', () => {
    render(<Footer />)

    expect(screen.getByText('© 2026, ALL RIGHT RESERVED')).toBeInTheDocument()
  })
})
