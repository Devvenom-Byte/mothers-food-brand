import { defineConfig, devices } from "@playwright/test";

// Browser tests: a real browser clicks through the production build like a customer.
// Locally they use the installed Microsoft Edge, so no browser download is needed.
// CI (Phase 5) installs Playwright's own Chromium instead: `npx playwright install chromium`.
const channel = process.env.CI ? undefined : "msedge";
const port = 3100;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: {
    baseURL: `http://localhost:${port}`,
    trace: "retain-on-failure"
  },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], channel, viewport: { width: 1440, height: 900 } }
    },
    {
      name: "mobile",
      use: { ...devices["Pixel 7"], channel, viewport: { width: 390, height: 844 } }
    }
  ],
  // Serves the production build, so run `npm run build` first (`npm run check` does).
  // A separate port keeps it clear of the dev server on 3000.
  webServer: {
    command: `npm run start -- --port ${port}`,
    url: `http://localhost:${port}`,
    reuseExistingServer: false,
    timeout: 60_000
  }
});
