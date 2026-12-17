import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  timeout: 60_000,
  use: { baseURL: "http://127.0.0.1:3456", ...devices["Desktop Chrome"] },
  webServer: {
    command: "npx next dev -p 3456",
    url: "http://127.0.0.1:3456",
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
