import { expect, test } from '@playwright/test'

const primaryLinks = [
  { name: 'Members', href: '#community' },
  { name: 'Trainers', href: '#network' },
  { name: 'For Gyms', href: '#network' },
  { name: 'How It Works', href: '#consistency-loop' },
  { name: 'About', href: '#network' },
]

test('desktop navbar links navigate to their sections and brand navigates home', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop', 'Desktop navigation coverage')

  await page.goto('/?source=navigation')

  const brand = page.getByRole('link', { name: 'PQ FIT home', exact: true })
  await expect(brand).toBeVisible()

  const primaryNavigation = page.getByRole('navigation', {
    name: 'Primary navigation',
  })
  await expect(primaryNavigation).toBeVisible()

  for (const { name, href } of primaryLinks) {
    await page.goto('/?source=navigation')
    const link = primaryNavigation.getByRole('link', { name })
    await expect(link).toBeVisible()
    await expect(link).toHaveAttribute('href', href)

    await link.click()
    await expect(page).toHaveURL(new RegExp(`${href.replace('#', '\\#')}$`))
    await expect(page.locator(href)).toBeVisible()
  }
  await page.goto('/?source=navigation')
  await expect(brand).toHaveAttribute('href', '/')
  await brand.click()
  await expect(page).toHaveURL(/\/$/)
  await expect(
    page.getByRole('heading', { level: 1, name: 'SHOW UP LEVEL UP' }),
  ).toBeVisible()
})

test('mobile menu links share section destinations and selecting a link closes the menu', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-mobile', 'Mobile navigation coverage')

  await page.goto('/?source=navigation')

  const openMenuButton = page.getByRole('button', { name: 'Open menu' })
  await expect(openMenuButton).toBeVisible()
  await openMenuButton.click()

  const mobileNavigation = page.getByRole('navigation', {
    name: 'Mobile navigation',
  })
  await expect(mobileNavigation).toBeVisible()
  for (const { name, href } of primaryLinks) {
    const link = mobileNavigation.getByRole('link', { name })
    await expect(link).toBeVisible()
    await expect(link).toHaveAttribute('href', href)
  }

  const trainersLink = mobileNavigation.getByRole('link', { name: 'Trainers' })
  await trainersLink.click()

  await expect(page).toHaveURL(/#network$/)
  await expect(page.locator('#network')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Open menu' })).toHaveAttribute(
    'aria-expanded',
    'false',
  )
  await expect(
    page.getByRole('navigation', { name: 'Mobile navigation' }),
  ).toHaveCount(0)
})

test('the working challenge CTA navigates to the PQ Score section', async ({ page }) => {
  await page.goto('/?source=cta')

  const cta = page.getByRole('link', { name: 'See the Difference' })
  await expect(cta).toHaveAttribute('href', '#pq-score')
  await cta.click()

  await expect(page).toHaveURL(/#pq-score$/)
  await expect(
    page.getByRole('heading', {
      level: 2,
      name: 'YOUR CONSISTENCY HAS A PQ SCORE',
    }),
  ).toBeVisible()
})
