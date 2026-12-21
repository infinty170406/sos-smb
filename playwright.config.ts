import { defineConfig } from '@playwright/test';
const baseURL = 'http://127.0.0.1:4283';
export default defineConfig({
  testDir: './parcours',
  workers: 2,
  use: {
    baseURL,
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4283 --strictPort',
    url: baseURL,
    reuseExistingServer: false,
  },
});
