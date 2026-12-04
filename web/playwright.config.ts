import { defineConfig, devices } from '@playwright/test';

const remote = process.env.ATLAS_URL;
const port = 4173;
const baseURL = remote || `http://127.0.0.1:${port}/`;

export default defineConfig({
  testDir: './tests',
  timeout: 45_000,
  expect: { timeout: 12_000 },
  workers: 2,
  use: {
    baseURL,
    launchOptions: {
      executablePath: process.env.CHROMIUM_PATH,
      args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
    },
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: remote ? undefined : {
    command: `npm run preview -- --port ${port} --strictPort`,
    port,
    timeout: 30_000,
  },
});
