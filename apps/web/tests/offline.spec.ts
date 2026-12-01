import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";

test("the shipped FFmpeg engine processes a real MP4 offline under production CSP", async ({
  page,
  context,
}) => {
  test.setTimeout(150000);
  const response = await page.goto("/?view=processing");
  const policy = response!.headers()["content-security-policy"];
  expect(policy).toBeTruthy();
  expect(policy.match(/script-src[^;]+/)![0]).not.toContain("'unsafe-inline'");
  expect(policy).toContain("'wasm-unsafe-eval'");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await context.setOffline(true);
  await page.reload();
  await page
    .getByLabel("Or choose MP4 files")
    .setInputFiles({
      name: "offline-synthetic.mp4",
      mimeType: "video/mp4",
      buffer: readFileSync("tests/fixtures/example.mp4"),
    });
  await expect(
    page.getByRole("button", { name: "Download MP4", exact: true }),
  ).toBeVisible({ timeout: 90000 });
  await expect(page.locator(".metadata-grid")).toContainText("h264");
});
test("installed content library reopens offline", async ({ page, context }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Content library" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Channels", exact: true }).click();
  await page.getByRole("button", { name: "Add channel" }).click();
  await page.getByLabel("Channel name").fill("Offline studio");
  await page.getByLabel("Username", { exact: true }).fill("@offline");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(
    page.getByRole("heading", { name: "Offline studio" }),
  ).toBeVisible();
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await context.setOffline(true);
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Offline studio" }),
  ).toBeVisible();
  await expect(page.getByText("Offline", { exact: true })).toBeVisible();
});
