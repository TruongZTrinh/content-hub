import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { writeFileSync, readFileSync } from "node:fs";
test("library, media studio and mobile themes pass automated accessibility checks", async ({
  page,
}) => {
  test.setTimeout(120000);
  await page.goto("/?view=import");
  await page.getByLabel("Choose import files").setInputFiles([
    {
      name: "synthetic-visual.mp4",
      mimeType: "video/mp4",
      buffer: readFileSync("tests/fixtures/example.mp4"),
    },
    {
      name: "synthetic-visual.txt",
      mimeType: "text/plain",
      buffer: Buffer.from(
        "Synthetic visual study\n\n#motion\nCredit: original test pattern",
      ),
    },
  ]);
  await page.getByRole("button", { name: "Save selected content" }).click();
  await expect(
    page.getByRole("heading", { name: "synthetic visual", exact: true }),
  ).toBeVisible();
  const reports = [];
  for (const theme of ["light", "dark"]) {
    await page.getByRole("link", { name: "Settings", exact: true }).click();
    await page
      .getByRole("combobox", { name: "Theme", exact: true })
      .selectOption(theme);
    await page.getByRole("link", { name: /^Library/ }).click();
    for (const width of [360, 768, 1440]) {
      await page.setViewportSize({ width, height: 960 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.addStyleTag({ content: ".card{content-visibility:visible}" });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      const report = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      reports.push({ theme, width, violations: report.violations });
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({
        path: `../../docs/screenshots/v2-library-${theme}-${width}.png`,
        fullPage: width !== 360,
      });
    }
  }
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.getByRole("link", { name: "Media studio", exact: true }).click();
  const studio = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  reports.push({ theme: "studio", width: 1440, violations: studio.violations });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({
    path: "../../docs/screenshots/v2-media-studio-desktop.png",
  });
  await page.setViewportSize({ width: 360, height: 960 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({
    path: "../../docs/screenshots/v2-media-studio-mobile.png",
    fullPage: true,
  });
  writeFileSync(
    "../../docs/accessibility-v2.json",
    JSON.stringify(reports, null, 2),
  );
  expect(reports.flatMap((r) => r.violations)).toEqual([]);
});
