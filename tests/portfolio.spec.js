import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { readFile } from 'node:fs/promises'
import { profile, projects } from '../src/portfolio.js'

test.beforeEach(async ({ page }) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('response', response => {
    if (response.status() >= 400) errors.push(response.url())
  })
  page.errorsFound = errors
})

test.afterEach(async ({ page }) => {
  expect(page.errorsFound).toEqual([])
})

for (const width of [320, 390, 768, 1024, 1440]) {
  test('navigation and layout at ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height: 880 })
    await page.goto('./')
    await expect(page.locator('h1')).toHaveText(profile.name)
    for (const section of ['About', 'Projects', 'Skills', 'Education', 'Achievements']) {
      if (width <= 800) await page.getByRole('button', { name: 'Open menu' }).click()
      const link = page.locator('nav').getByText(section)
      await link.click()
      const id = '#' + section.toLowerCase()
      await expect(page).toHaveURL(new RegExp(id + '$'))
      await expect(page.locator(id + ' h2')).toBeInViewport()
      await expect(link).toHaveAttribute('aria-current', 'location')
    }
    for (const detail of await page.locator('details').all()) {
      await detail.locator('summary').click()
      await expect(detail.locator('p')).toBeVisible()
    }
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    for (const image of await page.locator('img').all()) {
      await image.scrollIntoViewIfNeeded()
      await expect.poll(() => image.evaluate(el => el.naturalWidth)).toBeGreaterThan(0)
    }
    await page.getByText('Back to top').click()
    await expect(page.locator('h1')).toBeInViewport()
    await page.getByRole('link', { name: 'Back to profile' }).click()
    await expect(page.locator('h1')).toBeInViewport()
  })
}

test('profile links and project actions', async ({ page }) => {
  await page.goto('./')
  const links = await page.locator('a[href^="https"]').evaluateAll(els => els.map(el => el.href))
  expect(links.sort()).toEqual([profile.social.LinkedIn, ...Object.values(profile.social),
    ...projects.flatMap(p => [p.demo, p.source].filter(Boolean))].sort())
  await expect(page.locator('.project')).toHaveCount(projects.length)
  await expect(page.getByRole('link', { name: /Contact me/ })).toHaveAttribute('href', profile.social.LinkedIn)
})

test('public PDF opens and downloads unchanged', async ({ page, request }) => {
  await page.goto('./')
  const href = await page.getByRole('link', { name: 'View resume PDF' }).getAttribute('href')
  const response = await request.get(href)
  expect(response.headers()['content-type']).toContain('application/pdf')
  const body = await response.body()
  expect(body.subarray(0, 5).toString()).toBe('%PDF-')
  expect(body.toString('latin1').match(/\/Type\s*\/Page\b/g)).toHaveLength(1)
  const pending = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Download resume PDF' }).click()
  const file = await pending
  expect(file.suggestedFilename()).toBe(profile.resume)
  expect((await readFile(await file.path())).equals(body)).toBe(true)
})

test('keyboard menu, escape, skip link and theme persistence', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 850 })
  await page.goto('./')
  await page.locator('h1').waitFor()
  await page.keyboard.press('Tab')
  await expect(page.locator('.skip')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#about$/)
  const menu = page.locator('.menu')
  await menu.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('navigation').getByText('About')).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await page.getByRole('button', { name: /dark mode/ }).click()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.getByRole('button', { name: /light mode/ }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
})

test('share URL, clipboard and manual fallback', async ({ page, baseURL }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'share', { configurable: true, value: ({ url }) => { window.shared = url } })
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: url => { window.copied = url } } })
  })
  await page.goto('./#skills')
  const button = page.getByRole('button', { name: 'Share profile' })
  await button.click()
  expect(await page.evaluate(() => window.shared)).toBe(baseURL)
  await page.evaluate(() => Object.defineProperty(navigator, 'share', { value: undefined }))
  await button.click()
  expect(await page.evaluate(() => window.copied)).toBe(baseURL)
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }))
  await button.click()
  await expect(page.getByRole('textbox')).toHaveValue(baseURL)
  await page.getByRole('button', { name: 'Close', exact: true }).click()
  await expect(page.getByRole('dialog')).not.toBeVisible()
})

for (const dark of [false, true]) {
  test('axe accessibility scan in ' + (dark ? 'dark' : 'light') + ' mode', async ({ page }) => {
    await page.goto('./')
    await page.locator('h1').waitFor()
    if (dark) await page.getByRole('button', { name: /dark mode/ }).click()
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()
    expect(violations.map(v => [v.id, v.nodes.map(n => n.target)])).toEqual([])
  })
}
