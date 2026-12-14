// @ts-check
const { defineConfig, devices } = require('@playwright/test');

// Load environment variables from .env if present (falls back to defaults in CI or local runs)
require('dotenv').config();

module.exports = defineConfig({
  // Resolve all suites relative to this project directory.
  testDir: './tests',

  // Independent tests may run concurrently to shorten local and CI execution.
  fullyParallel: true,

  // Prevent accidental test.only commits from passing in CI
  forbidOnly: !!process.env.CI,

  // Retry once on CI to handle transient network hiccups; 0 retries locally for fast debugging
  retries: process.env.CI ? 1 : 0,

  // Limit workers on CI runners to avoid CPU contention
  workers: process.env.CI ? 2 : undefined,

  // Output concise terminal progress plus a rich interactive HTML report
  reporter: [['list'], ['html', { open: 'never' }],
            ['./reporters/csvReporter.js']]
  ,

  use: {
    // Base URL allows page.goto('/') instead of repeating the full domain
    baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',

    // Run headless by default unless HEADLESS=false is set in .env
    headless: process.env.HEADLESS !== 'false',

    // Capture full Playwright trace, screenshot, and video when debugging failures
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },

  // Target Chromium desktop browser (add Firefox/WebKit projects as needed)
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    }
  ]
});
