import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import {
  FadeIn,
  FadeUp,
  ScaleIn,
  SlideInLeft,
  SlideInRight,
  StaggerContainer,
  StaggerItem,
} from './index'

describe('scroll animation components', () => {
  it.each([
    ['FadeUp', FadeUp],
    ['FadeIn', FadeIn],
    ['SlideInLeft', SlideInLeft],
    ['SlideInRight', SlideInRight],
    ['ScaleIn', ScaleIn],
  ])('%s keeps its content available before the viewport trigger', (_, Animation) => {
    render(
      <Animation as="section" aria-label="Animated content">
        <h2>Section heading</h2>
      </Animation>,
    )

    expect(screen.getByRole('region', { name: 'Animated content' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Section heading' })).toBeInTheDocument()
  })

  it('preserves ordered list semantics for staggered children', () => {
    render(
      <StaggerContainer role="list" aria-label="Steps">
        <StaggerItem as="article" role="listitem">
          First step
        </StaggerItem>
        <StaggerItem as="article" role="listitem">
          Second step
        </StaggerItem>
      </StaggerContainer>,
    )

    const list = screen.getByRole('list', { name: 'Steps' })
    expect(within(list).getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      'First step',
      'Second step',
    ])
  })

  it('supports direct image animation without adding a layout wrapper', () => {
    render(
      <ScaleIn
        as="img"
        src="/hero-art.png"
        alt="Athlete in the gym"
        data-testid="animated-image"
      />,
    )

    const image = screen.getByRole('img', { name: 'Athlete in the gym' })
    expect(image).toHaveAttribute('src', '/hero-art.png')
    expect(image).toHaveAttribute('data-testid', 'animated-image')
  })
})
