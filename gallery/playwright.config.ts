import { fileURLToPath } from 'node:url'
import { existsSync, globSync } from 'node:fs'
import { homedir } from 'node:os'
import { chromium, defineConfig } from '@playwright/test'
const binary =
  process.env.GALLERY_CHROMIUM ??
  (existsSync(chromium.executablePath())
    ? undefined
    : globSync(
        homedir() +
          '/.cache/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell',
      )
        .sort()
        .at(-1))
export default defineConfig({
  testDir: '.',
  workers: 2,
  use: {
    launchOptions: { executablePath: binary },
    baseURL: 'http://127.0.0.1:5183',
    viewport: { width: 1280, height: 800 },
    actionTimeout: 5000,
  },
  webServer: {
    cwd: fileURLToPath(new URL('..', import.meta.url)),
    command:
      'pnpm exec vite preview --config gallery/vite.config.ts --host 127.0.0.1 --strictPort --port 5183',
    url: 'http://127.0.0.1:5183',
    reuseExistingServer: false,
  },
})
