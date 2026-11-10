import { expect, test } from '@playwright/test'

const revealTargets = [
  { section: '#pq-challenge', selector: '.pq-challenge__visual' },
  { section: '#pq-score', selector: 'picture' },
  { section: '#community', selector: '.pq-showcase-card' },
  { section: '#consistency-loop', selector: '.pq-consistency__phone' },
  { section: '#network', selector: '.pq-net-diagram' },
  { section: '#future-self', selector: '.pq-future-hero-cta-group' },
  { section: 'footer', selector: '.pq-footer-brand-col' },
]

test('sections reveal their content as they enter the viewport', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')

  for (const { section, selector } of revealTargets) {
    const target = page.locator(`${section} ${selector}`).first()
    const opacity = async () => {
      if (section === '#pq-score') {
        return target.evaluate((element) => {
          const reveal = element.parentElement?.parentElement
          return reveal ? Number.parseFloat(getComputedStyle(reveal).opacity) : 0
        })
      }

      return target.evaluate((element) => Number.parseFloat(getComputedStyle(element).opacity))
    }

    expect(await opacity()).toBe(0)
    await page.locator(section).evaluate((element) => element.scrollIntoView({ block: 'center' }))
    await expect.poll(opacity, { timeout: 5000 }).toBe(1)
  }

  const image = page.locator('#consistency-loop .pq-consistency__phone')
  const imageDetails = await image.evaluate((element: HTMLImageElement) => {
    const canvas = document.createElement('canvas')
    canvas.width = 1
    canvas.height = 1
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Canvas 2D context is unavailable')
    context.drawImage(element, 0, 0, 1, 1, 0, 0, 1, 1)

    return {
      alpha: context.getImageData(0, 0, 1, 1).data[3],
      src: element.currentSrc,
      width: element.getBoundingClientRect().width,
    }
  })

  expect(imageDetails.alpha).toBe(0)
  expect(imageDetails.src).toContain('consistency-phone-cutout')
  expect(imageDetails.width).toBeGreaterThan(150)
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth),
  ).toBe(0)
})

test('reduced motion keeps content visible and stops decorative movement', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')

  const phone = page.locator('#consistency-loop .pq-consistency__phone')
  await expect(phone).toHaveCSS('opacity', '1')
  await expect(phone).toHaveCSS('transform', 'none')

  const networkNode = page.locator('.pq-net-connection-node').first()
  await expect(networkNode).toHaveCSS('transform', 'none')
  await expect(networkNode).toHaveCSS('opacity', '0.9')
})

test('mobile and tablet layouts stay centered without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')

  for (const width of [360, 375, 390, 430, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    const layout = await page.evaluate(() => {
      const section = document.querySelector('#consistency-loop')
      const phone = document.querySelector('.pq-consistency__phone')
      if (!section || !phone) throw new Error('Consistency Loop elements are missing')

      const sectionBounds = section.getBoundingClientRect()
      const phoneBounds = phone.getBoundingClientRect()
      const overlapsStep = Array.from(document.querySelectorAll('.pq-consistency__step')).some(
        (step) => {
          const bounds = step.getBoundingClientRect()
          return (
            phoneBounds.left < bounds.right &&
            phoneBounds.right > bounds.left &&
            phoneBounds.top < bounds.bottom &&
            phoneBounds.bottom > bounds.top
          )
        },
      )

      return {
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
        phoneCenter: phoneBounds.left + phoneBounds.width / 2,
        sectionCenter: sectionBounds.left + sectionBounds.width / 2,
        overlapsStep,
      }
    })

    expect(layout.scrollWidth, `${width}px document width`).toBe(layout.clientWidth)
    expect(layout.overlapsStep, `${width}px phone/card overlap`).toBe(false)
    if (width <= 680) {
      expect(Math.abs(layout.phoneCenter - layout.sectionCenter), `${width}px phone center`).toBeLessThan(1)
    }
  }
})
