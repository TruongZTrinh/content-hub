import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
async function photo(page: Page, color: string) {
  return Buffer.from(
    await page.evaluate((color) => {
      const canvas = document.createElement("canvas");
      canvas.width = 360;
      canvas.height = 480;
      const context = canvas.getContext("2d")!;
      context.fillStyle = color;
      context.fillRect(0, 0, 360, 480);
      context.fillStyle = "#291c31";
      context.font = "24px sans-serif";
      context.fillText("Synthetic photo", 40, 200);
      return canvas.toDataURL("image/png").split(",")[1];
    }, color),
    "base64",
  );
}
async function stored(page: Page) {
  return page.evaluate(
    async () =>
      new Promise<{ value: any; assets: string[] }>((resolve, reject) => {
        const request = indexedDB.open("content-hub");
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result,
            tx = db.transaction(["state", "assets"], "readonly"),
            state = tx.objectStore("state").get("library"),
            assets = tx.objectStore("assets").getAllKeys();
          tx.oncomplete = () => {
            resolve({
              value: state.result.value,
              assets: assets.result.map(String),
            });
            db.close();
          };
          tx.onerror = () => reject(tx.error);
        };
      }),
  );
}
test("replace one carousel photo atomically, preserve drafts/history, reject invalid input and discard without storing", async ({
  page,
}) => {
  await page.goto("/?view=import");
  const a = await photo(page, "#dbc8e6"),
    b = await photo(page, "#b8d8ce"),
    replacement = await photo(page, "#e4bead");
  await page.getByLabel("Choose import files").setInputFiles([
    { name: "set_01.png", mimeType: "image/png", buffer: a },
    { name: "set_02.png", mimeType: "image/png", buffer: b },
    {
      name: "set.txt",
      mimeType: "text/plain",
      buffer: Buffer.from(
        "Original caption\n\nCredit: synthetic creator\nLicense: CC BY 4.0",
      ),
    },
  ]);
  await page
    .getByRole("button", { name: "Save selected content", exact: true })
    .click();
  await expect(page.locator(".media-card")).toHaveCount(1);
  const before = await stored(page),
    original = before.value.contents[0];
  await page.getByRole("button", { name: "Open details", exact: true }).click();
  await expect(page.getByLabel("Relink media", { exact: true })).toHaveCount(0);
  await page
    .getByLabel("Replace photo: set_01.png", { exact: true })
    .setInputFiles({
      name: "bad.png",
      mimeType: "image/png",
      buffer: Buffer.from("synthetic invalid image"),
    });
  await expect(page.locator(".dialog .error")).toContainText("signature");
  expect((await stored(page)).value).toEqual(before.value);
  await page.getByLabel("Title", { exact: true }).fill("Draft title kept");
  await page
    .getByRole("textbox", { name: "Caption", exact: true })
    .fill("Edited caption stays\n\nCredit: synthetic creator");
  await page
    .getByLabel("Replace photo: set_01.png", { exact: true })
    .setInputFiles({
      name: "replacement.png",
      mimeType: "image/png",
      buffer: replacement,
    });
  await expect(page.locator(".carousel-editor li").first()).toContainText(
    "replacement.png",
  );
  await expect(page.locator(".carousel-editor li")).toHaveCount(2);
  await expect(page.getByLabel("Title", { exact: true })).toHaveValue(
    "Draft title kept",
  );
  expect(await stored(page)).toEqual(before);
  await page.evaluate(() => {
    const original = IDBObjectStore.prototype.put;
    (window as any).__restorePut = () => {
      IDBObjectStore.prototype.put = original;
    };
    IDBObjectStore.prototype.put = function (
      ...args: Parameters<IDBObjectStore["put"]>
    ) {
      if (this.name === "state")
        throw new DOMException("Synthetic quota failure", "QuotaExceededError");
      return original.apply(this, args);
    };
  });
  await page.getByRole("button", { name: "Save changes", exact: true }).click();
  await expect(page.locator(".dialog .error")).toBeVisible();
  expect(await stored(page)).toEqual(before);
  await page.evaluate(() => (window as any).__restorePut());
  await page.getByRole("button", { name: "Save changes", exact: true }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  const after = await stored(page),
    saved = after.value.contents[0];
  expect(saved.assets).toHaveLength(2);
  expect(saved.assets[0].filename).toBe("replacement.png");
  expect(saved.assets[1]).toEqual(original.assets[1]);
  expect(saved.mediaAssetId).toBe(saved.assets[0].id);
  expect(saved.thumbnailId).toBe(saved.assets[0].id);
  expect(saved.originalCaptionText).toBe(original.originalCaptionText);
  expect(saved.title).toBe("Draft title kept");
  expect(saved.version).toBe(original.version + 1);
  expect(after.value.tasks).toEqual(before.value.tasks);
  expect(after.assets).toContain(original.assets[0].id);
  expect(saved.fileSize).toBe(replacement.length + b.length);
  await page.reload();
  await page.getByRole("button", { name: "Open details", exact: true }).click();
  await expect(
    page.getByRole("textbox", { name: "Caption", exact: true }),
  ).toContainText("Edited caption stays");
  await page
    .getByLabel("Replace photo: set_02.png", { exact: true })
    .setInputFiles({ name: "discard.png", mimeType: "image/png", buffer: a });
  await expect(page.locator(".carousel-editor li").last()).toContainText(
    "discard.png",
  );
  await page.getByRole("button", { name: "Close", exact: true }).click();
  await page
    .getByRole("button", { name: "Discard changes", exact: true })
    .click();
  expect(await stored(page)).toEqual(after);
  await page.getByRole("button", { name: "Open details", exact: true }).click();
  await expect(page.locator(".carousel-editor li").last()).toContainText(
    "set_02.png",
  );
  for (const theme of ["light", "dark"]) {
    await page.evaluate((theme) => {
      document.documentElement.dataset.theme = theme;
      document.documentElement.style.colorScheme = theme;
    }, theme);
    for (const width of [360, 768, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(result.violations).toEqual([]);
      await page.screenshot({
        path: `../../docs/screenshots/carousel-031-${theme}-${width}.png`,
        fullPage: true,
      });
    }
  }
});
