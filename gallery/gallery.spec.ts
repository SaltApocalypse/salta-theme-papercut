import { test, expect } from '@playwright/test'
import * as components from '../src/components'
test('each exported component has a working local route on desktop and mobile', async ({ page }) => {
  const faults: string[] = []
  page.on('pageerror', (e) => faults.push(e.message))
  await page.route('**/*', (r) => {
    if (new URL(r.request().url()).hostname !== '127.0.0.1') {
      faults.push(r.request().url())
      return r.abort()
    }
    return r.continue()
  })
  await page.goto('/')
  const nav = page.getByRole('navigation', { name: 'Components' })
  await expect(nav.getByRole('link')).toHaveCount(Object.keys(components).length + 1)
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 850 })
    for (const name of [...Object.keys(components), 'Tokens']) {
      await page.goto('/#' + name)
      await expect(page.locator('nav.catalog a[aria-current=page]')).toHaveAttribute('href', '#' + name)
      if (name === 'Tokens') {
        await expect(page.locator('.swatch').first()).toBeVisible()
        const missing = await page
          .locator('.swatch')
          .evaluateAll((list) =>
            list
              .filter((el) => !el.querySelector('span')?.textContent?.trim())
              .map((el) => el.textContent),
          )
        expect(missing).toEqual([])
      } else {
        await expect(page.locator('[data-preview] .target > *').first()).toBeAttached()
        await expect(page.locator('.imports code')).toContainText('import { ' + name + ' }')
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth), name).toBeLessThanOrEqual(
        width,
      )
    }
  }
  expect(faults).toEqual([])
})
test('button controls drive the rendered button and the copied example', async ({ page }) => {
  await page.goto('/')
  const action = page.locator('[data-preview] button').first()
  await expect(action).toHaveCSS('background-color', 'rgb(255, 141, 160)')
  await page.getByLabel('Label', { exact: true }).fill('Confirm')
  await action.click()
  await expect(page.locator('output')).toContainText('1')
  await page.getByRole('switch', { name: 'Disabled' }).click()
  await expect(action).toBeDisabled()
  await expect(page.locator('.snippet code').first()).toContainText('Confirm')
  await expect(page.locator('.snippet code').first()).toContainText('disabled')
  await page.getByRole('button', { name: 'Reset' }).click()
  await expect(action).toBeEnabled()
  await expect(page.locator('output')).toContainText('0')
  await page.getByRole('switch', { name: 'Reduce motion' }).click()
  await expect(action).toHaveCSS('transition-duration', '0s')
})
test('search, keyboard navigation, toggle, input and alerts', async ({ page }) => {
  await page.goto('/')
  const search = page.getByLabel('Find component')
  await expect(search).toBeVisible()
  await page.keyboard.press('/')
  await expect(search).toBeFocused()
  await search.fill('toggle')
  await search.press('Enter')
  const toggle = page.getByRole('switch', { name: 'Updates' })
  await expect(toggle).toBeChecked()
  await toggle.press('Space')
  await expect(toggle).not.toBeChecked()
  await page.goto('/#Input')
  await page.getByLabel('Station').fill('Orbit')
  await page.getByRole('switch', { name: 'Read only' }).click()
  await expect(page.getByLabel('Station')).not.toBeEditable()
  await page.goto('/#Alert')
  await page.getByRole('button', { name: 'Show alert' }).click()
  await expect(page.getByRole('alert')).toContainText('Sample notification')
  await expect(page.getByRole('alert')).toHaveCount(0)
})
test('mobile menu and component-specific controls', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 840 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Browse components' }).click()
  await page.getByRole('link', { name: 'Dropdown' }).click()
  await expect(page.locator('nav.catalog')).toBeHidden()
  const menu = page.getByRole('combobox', { name: 'Destination' })
  await expect(menu.getByRole('option', { name: 'Archive' })).toBeDisabled()
  await menu.selectOption('observatory')
  await expect(page.locator('output')).toContainText('observatory')
  await page.goto('/#Tokens')
  const base = page.locator('.swatch').first()
  await expect(base).toContainText('#fffaf8')
  await page.getByRole('switch', { name: 'Dark theme' }).click()
  await expect(base).toContainText('#1c151a')
  await page.goto('/#Button')
  await page.getByLabel('Variant').selectOption('success')
  await expect(page.locator('.target button')).toHaveCSS('background-color', 'rgb(34, 197, 94)')
})

test('面板可独立重播内容，减少动态效果时不播放', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/#Panel')
  const content = page.locator('[data-preview] [data-salta-motion="content"]')
  const replay = page.getByRole('button', { name: 'Replay content' })
  await expect(content).toHaveCSS('animation-name', /content-in/)
  await expect(content.locator('[data-salta-motion="focus"]')).toHaveCSS('animation-name', /focus-line/)
  await replay.click()
  await expect(replay).toBeFocused()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(content).toHaveCSS('animation-name', 'none')
  await expect(content).toBeVisible()
})
