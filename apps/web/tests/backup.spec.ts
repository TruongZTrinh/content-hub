import { test, expect, type Page } from "@playwright/test";
import JSZip from "jszip";
import fs from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
async function snapshot(page: Page) {
  return page.evaluate(
    () =>
      new Promise<any>((resolve, reject) => {
        const request = indexedDB.open("content-hub");
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result,
            tx = db.transaction(["state", "assets"], "readonly");
          const state = tx.objectStore("state").get("library"),
            assets = tx.objectStore("assets").getAll();
          tx.oncomplete = async () => {
            db.close();
            try {
              resolve({
                state: state.result,
                assets: await Promise.all(
                  assets.result.map(async (a: any) => ({
                    id: a.id,
                    name: a.name,
                    mime: a.blob.type,
                    sha: Array.from(
                      new Uint8Array(
                        await crypto.subtle.digest(
                          "SHA-256",
                          await a.blob.arrayBuffer(),
                        ),
                      ),
                      (n) => n.toString(16).padStart(2, "0"),
                    ).join(""),
                  })),
                ),
              });
            } catch (e) {
              reject(e);
            }
          };
          tx.onerror = () => reject(tx.error);
        };
      }),
  );
}
async function prepare(page: Page) {
  await page.goto("/?view=import");
  const png = Buffer.from(
    await page.evaluate(() => {
      const c = document.createElement("canvas");
      c.width = 10;
      c.height = 10;
      c.getContext("2d")!.fillRect(0, 0, 10, 10);
      return c.toDataURL("image/png").split(",")[1];
    }),
    "base64",
  );
  await page.getByLabel("Choose import files").setInputFiles([
    { name: "ảnh.png", mimeType: "image/png", buffer: png },
    {
      name: "ảnh.txt",
      mimeType: "text/plain",
      buffer: Buffer.from("Chú thích 🌿\n\nCredit: Synthetic source"),
    },
  ]);
  await page
    .getByRole("button", { name: "Save selected content", exact: true })
    .click();
  await expect
    .poll(async () => (await snapshot(page)).state?.value.contents.length)
    .toBe(1);
  await page.goto("/?view=settings");
  const pending = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Download complete backup", exact: true })
    .click();
  const download = await pending,
    bytes = await fs.readFile((await download.path())!);
  return { bytes, original: await snapshot(page) };
}
test("complete backup verifies bytes, rejects corrupt media, honors cancellation and restores with fresh IDs", async ({
  page,
}) => {
  const { bytes, original } = await prepare(page);
  const zip = await JSZip.loadAsync(bytes),
    manifest = JSON.parse(await zip.file("manifest.json")!.async("string"));
  expect(manifest.library).toEqual(original.state.value);
  expect(manifest.assets.length).toBe(original.assets.length);
  for (const asset of manifest.assets) {
    expect((await zip.file(asset.entry)!.async("uint8array")).length).toBe(
      asset.size,
    );
    expect(original.assets.some((a: any) => a.sha === asset.sha256)).toBe(true);
  }
  const first = manifest.assets[0],
    bad = await zip.file(first.entry)!.async("uint8array");
  bad[0] ^= 255;
  zip.file(first.entry, bad);
  const corrupt = await zip.generateAsync({
    type: "nodebuffer",
    compression: "STORE",
  });
  await page.locator('input[name="restore-complete"]').setInputFiles({
    name: "corrupt.zip",
    mimeType: "application/zip",
    buffer: corrupt,
  });
  await expect(page.getByText(/failed its SHA-256/).first()).toBeVisible();
  expect(await snapshot(page)).toEqual(original);
  page.once("dialog", (d) => d.dismiss());
  await page.locator('input[name="restore-complete"]').setInputFiles({
    name: "backup.zip",
    mimeType: "application/zip",
    buffer: bytes,
  });
  await expect(
    page.getByRole("button", { name: "Download complete backup", exact: true }),
  ).toBeEnabled();
  expect(await snapshot(page)).toEqual(original);
  page.once("dialog", (d) => d.accept());
  await page.locator('input[name="restore-complete"]').setInputFiles({
    name: "backup.zip",
    mimeType: "application/zip",
    buffer: bytes,
  });
  await expect(
    page.getByText("Complete backup restored", { exact: true }),
  ).toBeVisible();
  const restored = await snapshot(page),
    content = restored.state.value.contents[0];
  expect(content.caption).toBe(original.state.value.contents[0].caption);
  expect(content.mediaAssetId).not.toBe(
    original.state.value.contents[0].mediaAssetId,
  );
  expect(restored.state.value.tasks).toEqual(original.state.value.tasks);
  expect(
    restored.assets.find((a: any) => a.id === content.mediaAssetId).sha,
  ).toBe(
    original.assets.find(
      (a: any) => a.id === original.state.value.contents[0].mediaAssetId,
    ).sha,
  );
  expect(restored.assets.length).toBe(original.assets.length * 2);
  await page.reload();
  expect((await snapshot(page)).state).toEqual(restored.state);
  for (const theme of ["light", "dark"]) {
    await page.getByRole("combobox", { name: "Theme", exact: true }).selectOption(theme);
    for (const width of [360, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    }
  }
  await page.getByRole("combobox", { name: "Language", exact: true }).selectOption("vi");
  await expect(
    page.getByRole("heading", {
      name: "Sao lưu toàn bộ thư viện",
      exact: true,
    }),
  ).toBeVisible();
  await page.screenshot({
    path: "../../docs/screenshots/backup-032-settings.png",
    fullPage: true,
  });
});
test("quota failure during complete restore keeps original metadata and media; retry succeeds", async ({
  page,
}) => {
  const { bytes, original } = await prepare(page);
  await page.evaluate(() => {
    const put = IDBObjectStore.prototype.put;
    (window as any).restoreBackupPut = () => {
      IDBObjectStore.prototype.put = put;
    };
    IDBObjectStore.prototype.put = function (value: any, key?: IDBValidKey) {
      if (this.name === "assets")
        throw new DOMException(
          "Synthetic backup quota failure",
          "QuotaExceededError",
        );
      return key === undefined
        ? put.call(this, value)
        : put.call(this, value, key);
    };
  });
  page.on("dialog", (d) => d.accept());
  const input = page.locator('input[name="restore-complete"]');
  await input.setInputFiles({
    name: "backup.zip",
    mimeType: "application/zip",
    buffer: bytes,
  });
  await expect(
    page.getByText(/Synthetic backup quota failure/).first(),
  ).toBeVisible();
  expect(await snapshot(page)).toEqual(original);
  await page.evaluate(() => (window as any).restoreBackupPut());
  await input.setInputFiles({
    name: "backup.zip",
    mimeType: "application/zip",
    buffer: bytes,
  });
  await expect(
    page.getByText("Complete backup restored", { exact: true }),
  ).toBeVisible();
});
