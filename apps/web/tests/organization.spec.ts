import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
test("folder organization, list view, bulk statuses and individual copy actions", async ({
  page,
}) => {
  await page.goto("/?view=import");
  await page.getByLabel("Choose import files").setInputFiles([
    {
      name: "synthetic-clip.mp4",
      mimeType: "video/mp4",
      buffer: readFileSync("tests/fixtures/example.mp4"),
    },
    {
      name: "synthetic-clip.txt",
      mimeType: "text/plain",
      buffer: Buffer.from(
        "Synthetic caption\n#test\nCredit: synthetic creator",
      ),
    },
  ]);
  await page.getByRole("button", { name: "Save selected content" }).click();
  await page.getByRole("button", { name: "Open details", exact: true }).click();
  await page.getByLabel("Folder", { exact: true }).fill("Studio");
  await page.getByLabel("Tags", { exact: true }).fill("review, synthetic");
  await page
    .getByLabel("Source URL", { exact: true })
    .fill("https://example.com/synthetic");
  await page
    .getByLabel("Attribution", { exact: true })
    .fill("Credit: synthetic creator");
  await page.getByRole("button", { name: "Save changes", exact: true }).click();
  await page
    .getByRole("combobox", { name: "Folder", exact: true })
    .selectOption("Studio");
  await page.getByRole("button", { name: "List view", exact: true }).click();
  await expect(page.locator(".media-list .media-card")).toHaveCount(1);
  await page.getByRole("searchbox").fill("review");
  await expect(page.locator(".media-card")).toHaveCount(1);
  await page
    .getByRole("checkbox", { name: "Select synthetic clip", exact: true })
    .check();
  await page
    .getByRole("button", { name: "Move to drafts", exact: true })
    .click();
  await expect(page.locator(".media-card")).toContainText("draft");
  await page.getByRole("button", { name: "Open details", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Copy Hashtags", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Copy Creator credit", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Copy Source URL", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Inspect media", exact: true })
    .click();
  await expect(page.locator(".metadata-grid")).toContainText("h264", {
    timeout: 30000,
  });
});
