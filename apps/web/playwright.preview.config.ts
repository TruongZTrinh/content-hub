import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  outputDir: "test-results/preview-031",
  testMatch: [
    "**/carousel-repair.spec.ts",
    "**/journeys.spec.ts",
    "**/organization.spec.ts",
    "**/smart-inbox.spec.ts",
    "**/accessibility.spec.ts",
  ],
  timeout: 90000,
  workers: 1,
  use: {
    baseURL: "http://127.0.0.1:3510",
    launchOptions: { channel: "msedge" },
  },
  webServer: {
    command: "node scripts/serve.mjs 3510",
    url: "http://127.0.0.1:3510",
  },
  reporter: "list",
});
