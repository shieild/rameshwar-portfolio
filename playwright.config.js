import { defineConfig } from '@playwright/test'

const baseURL = process.env.SITE_URL || 'http://127.0.0.1:4186/rameshwar-portfolio/'

export default defineConfig({
  testDir: 'tests',
  workers: 2,
  fullyParallel: true,
  use: {
    baseURL,
    channel: process.env.BROWSER_CHANNEL || undefined,
    reducedMotion: 'reduce',
  },
  webServer: process.env.SITE_URL ? undefined : {
    command: 'npm run preview -- --host 127.0.0.1 --port 4186 --strictPort',
    url: baseURL,
  },
})
