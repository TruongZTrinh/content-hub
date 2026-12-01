import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import JSZip from "jszip";
import { readFileSync } from "node:fs";

test("ordered carousel, explainable classification, duplicate protection and persistent publishing review", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/?view=channels");
  await page.getByRole("button", { name: "Add channel", exact: true }).click();
  await page.getByLabel("Channel name").fill("Cats EN");
  await page.getByLabel("Username", { exact: true }).fill("@synthetic-cats");
  await page
    .getByLabel("Classification keywords (comma separated)")
    .fill("cats, kitten");
  await page.getByRole("button", { name: "Save changes", exact: true }).click();
  const png = await page.evaluate(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 360;
    canvas.height = 480;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#d8c0e8";
    ctx.fillRect(0, 0, 360, 480);
    ctx.fillStyle = "#382445";
    ctx.font = "28px sans-serif";
    ctx.fillText("Synthetic photo", 40, 230);
    return canvas.toDataURL("image/png").split(",")[1];
  });
  const files = [
    {
      name: "outfit_02.png",
      mimeType: "image/png",
      buffer: Buffer.from(png, "base64"),
    },
    {
      name: "outfit_01.png",
      mimeType: "image/png",
      buffer: Buffer.from(png, "base64"),
    },
    {
      name: "outfit.txt",
      mimeType: "text/plain",
      buffer: Buffer.from(
        "Synthetic cat photos 🐱\n\n#cats #kitten\nCredit: synthetic creator · CC BY 4.0",
      ),
    },
  ];
  await page.getByRole("link", { name: "Import", exact: true }).click();
  await page.getByLabel("Choose import files").setInputFiles(files);
  await expect(
    page.getByRole("combobox", { name: "Target channel", exact: true }),
  ).toHaveValue(/.+/);
  await page
    .getByRole("button", { name: "Save selected content", exact: true })
    .click();
  await expect(page.locator(".media-card")).toHaveCount(1);
  await expect(page.locator(".media-card")).toContainText("2 photos");
  await page.getByRole("button", { name: "Open details", exact: true }).click();
  const carousel = page.getByRole("region", { name: "Carousel order" });
  await expect(carousel.locator("li").first()).toContainText("outfit_01.png");
  await page
    .getByRole("button", { name: "Move later: outfit_01.png", exact: true })
    .click();
  await expect(carousel.locator("li").first()).toContainText("outfit_02.png");
  await page.getByLabel("Title", { exact: true }).fill("Reviewed carousel");
  await page.getByRole("button", { name: "Save changes", exact: true }).click();
  await page.reload();
  await page.getByRole("button", { name: "Open details", exact: true }).click();
  await expect(
    page.getByRole("region", { name: "Carousel order" }).locator("li").first(),
  ).toContainText("outfit_02.png");
  await expect(
    page.getByRole("textbox", { name: "Caption", exact: true }),
  ).toContainText("synthetic creator");
  const violations = (
    await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze()
  ).violations;
  expect(violations).toEqual([]);
  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: 960 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.screenshot({
      path: `../../docs/screenshots/p0-carousel-${width}.png`,
      fullPage: true,
    });
  }
  await page.getByRole("button", { name: "Save changes", exact: true }).click();
  await page.getByRole("link", { name: "Import", exact: true }).click();
  await page.getByLabel("Choose import files").setInputFiles(files);
  await page
    .getByRole("button", { name: "Save selected content", exact: true })
    .click();
  // Reordering does not make the same photos a new content package.
  await expect(page.locator(".media-card")).toHaveCount(1);
  await page.getByRole("link", { name: "Import", exact: true }).click();
  await page.getByLabel("Choose import files").setInputFiles(files);
  await page
    .getByRole("button", { name: "Save selected content", exact: true })
    .click();
  await expect(page.locator(".media-card")).toHaveCount(1);
  await page
    .getByRole("link", { name: "Publishing queue", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Mark as published", exact: true }),
  ).toHaveCount(1);
  await page.evaluate(() => {
    Object.defineProperty(navigator, "canShare", {
      configurable: true,
      value: () => true,
    });
    Object.defineProperty(navigator, "share", {
      configurable: true,
      value: async () => {
        throw new DOMException("Share failed", "DataError");
      },
    });
  });
  const downloadEvent = page.waitForEvent("download");
  await page.getByRole("button", { name: "Share media", exact: true }).click();
  const downloaded = await downloadEvent;
  expect(downloaded.suggestedFilename()).toBe("content-hub-carousel.zip");
  const zip = await JSZip.loadAsync(readFileSync((await downloaded.path())!));
  expect(Object.keys(zip.files).filter((name) => !zip.files[name].dir)).toEqual(
    ["01-outfit_02.png", "02-outfit_01.png"],
  );
  await expect(
    page.getByText("Prepared publishing text", { exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByText("Prepared publishing text", { exact: true }),
  ).toBeVisible();
});

test("unknown channel stays unclassified and spoofed photos do not commit", async ({
  page,
}) => {
  await page.goto("/?view=import");
  await page.getByLabel("Choose import files").setInputFiles([
    {
      name: "bad.jpg",
      mimeType: "image/jpeg",
      buffer: Buffer.from("not a JPEG"),
    },
    {
      name: "bad.txt",
      mimeType: "text/plain",
      buffer: Buffer.from("No channel metadata"),
    },
  ]);
  await expect(
    page.getByRole("combobox", { name: "Target channel", exact: true }),
  ).toHaveValue("");
  await page
    .getByRole("button", { name: "Save selected content", exact: true })
    .click();
  await expect(page.locator(".notice[role=alert]")).toContainText("signature");
  await page.reload();
  await page.getByRole("link", { name: /^Library/ }).click();
  await expect(page.locator(".media-card")).toHaveCount(0);
});
