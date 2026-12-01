import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";
test("import, caption editing, per-channel publication and responsive layout", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Content library" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Channels", exact: true }).click();
  await page.getByRole("button", { name: "Add channel" }).click();
  await page.getByLabel("Channel name").fill("Synthetic channel");
  await page.getByLabel("Username", { exact: true }).fill("@synthetic");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(
    page.getByRole("heading", { name: "Synthetic channel" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Import", exact: true }).click();
  await page.getByLabel("Choose import files").setInputFiles([
    {
      name: "example.mp4",
      mimeType: "video/mp4",
      buffer: readFileSync("tests/fixtures/example.mp4"),
    },
    {
      name: "example.txt",
      mimeType: "text/plain",
      buffer: Buffer.from("Tiếng Việt 🐱\n#cats\nCredit: synthetic"),
    },
  ]);
  await expect(
    page.getByRole("heading", { name: "Review your import" }),
  ).toBeVisible();
  await page.getByRole("combobox", { name: "Target channel", exact: true }).selectOption({label:"Synthetic channel"});
  await page.getByRole("button", { name: "Save selected content" }).click();
  await expect(
    page.getByRole("heading", { name: "example", exact: true }),
  ).toBeVisible({ timeout: 20000 });
  await page.getByRole("button", { name: "Open details", exact: true }).click();
  await page
    .getByLabel("Title", { exact: true })
    .fill("Edited synthetic content");
  await page
    .getByRole("textbox", { name: "Caption", exact: true })
    .fill("Edited caption 🐱\n#cats");
  await page.getByRole("button", { name: "Save changes", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Edited synthetic content" }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Publishing queue", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Mark as published", exact: true })
    .click();
  await page
    .getByLabel("I posted this content to the channel shown above.")
    .check();
  await page.getByRole("button", { name: "Confirm published" }).click();
  await expect(page.getByText("Published", { exact: true })).toBeVisible();
  await page.getByRole("link", { name: /^Library/ }).click();
  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: 960 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.addStyleTag({ content: ".card{content-visibility:visible}" });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: `../../docs/screenshots/content-${width}.png`,
      fullPage: true,
    });
  }
  await page.getByRole("link", { name: "Settings", exact: true }).click();
  await page
    .getByRole("combobox", { name: "Theme", exact: true })
    .selectOption("dark");
  await page
    .getByRole("combobox", { name: "Language", exact: true })
    .selectOption("vi");
  await expect(
    page.getByRole("heading", { name: "Giao diện và ngôn ngữ", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("combobox", { name: "Giao diện", exact: true }),
  ).toHaveValue("dark");
  await page
    .getByRole("combobox", { name: "Ngôn ngữ", exact: true })
    .selectOption("en");
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({
    path: "../../docs/screenshots/content-dark.png",
    fullPage: true,
  });
});
