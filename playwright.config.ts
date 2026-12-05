import { defineConfig } from '@playwright/test'

const port = Number(process.env.MATHPHYS_TEST_PORT ?? 4173)
const origin = 'http://127.0.0.1:' + port

export default defineConfig({
  testDir: './tests/e2e',
  use: { baseURL: origin, channel: process.env.MATHPHYS_BROWSER_CHANNEL },
  webServer: {
    command: 'pnpm preview --host 127.0.0.1 --port ' + port + ' --strictPort',
    url: origin,
    reuseExistingServer: !process.env.CI,
  },
})
