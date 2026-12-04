import { defineConfig } from '@playwright/test';

const baseURL = process.env.SITE_TEST_URL ?? 'http://127.0.0.1:3000';

export default defineConfig({
  testDir: './tests/e2e',
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
    screenshot: 'only-on-failure',
  },
  webServer: process.env.SITE_TEST_URL ? undefined : {
    command: 'npm run dev -- --hostname 127.0.0.1', url: baseURL, reuseExistingServer: true,
  },
});
