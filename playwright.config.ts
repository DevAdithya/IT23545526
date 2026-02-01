import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    browserName: 'chromium',
    headless: true,
    baseURL: 'https://www.swifttranslator.com/',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },
  timeout: 30000
});
