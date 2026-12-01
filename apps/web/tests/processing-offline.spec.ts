import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
test("production FFmpeg processes offline under the exported CSP", async ({
  page,
  context,
}) => {
  test.setTimeout(120000);
  const response = await page.goto("/?view=processing");
  const csp = response!.headers()["content-security-policy"];
  expect(csp).toContain("'sha256-");
  expect(csp.match(/script-src[^;]+/)?.[0]).not.toContain("'unsafe-inline'");
  await expect(
    page.getByRole("heading", { name: "Media studio", exact: true }),
  ).toBeVisible();
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await context.setOffline(true);
  await page.reload();
  await page
    .getByLabel("Or choose MP4 files")
    .setInputFiles({
      name: "synthetic-offline.mp4",
      mimeType: "video/mp4",
      buffer: readFileSync("tests/fixtures/example.mp4"),
    });
  await expect(
    page.getByRole("button", { name: "Download MP4", exact: true }),
  ).toBeVisible({ timeout: 60000 });
  await expect(page.locator(".metadata-grid")).toContainText("h264");
});
