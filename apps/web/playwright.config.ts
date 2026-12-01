import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  testIgnore: ["**/offline.spec.ts", "**/processing-offline.spec.ts"],
  timeout: 60000,
  workers: 1,
  use: {
    baseURL: "http://127.0.0.1:3300",
    browserName: "chromium",
    launchOptions: { channel: process.env.CI ? undefined : "msedge" },
  },
  webServer: {
    command: "pnpm dev",
    url: "http://127.0.0.1:3300",
    reuseExistingServer: true,
  },
  reporter: "list",
});
