import { defineConfig } from "vitest/config";
export default defineConfig({
  test: {
    include: [
      "packages/**/*.test.ts",
      "apps/mobile/src/backup-transaction.test.ts",
    ],
    testTimeout: 30000,
  },
});
