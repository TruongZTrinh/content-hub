import { test, expect, type Page } from "@playwright/test";

async function addChannel(page: Page, name: string) {
  await page.getByRole("button", { name: "Add channel", exact: true }).click();
  await page.getByLabel("Channel name", { exact: true }).fill(name);
  await page.getByLabel("Username", { exact: true }).fill("@synthetic");
  await page.getByRole("button", { name: "Save changes", exact: true }).click();
}
async function snapshot(page: Page) {
  return page.evaluate(
    () =>
      new Promise<{ state: any; assets: string[] }>((resolve, reject) => {
        const request = indexedDB.open("content-hub");
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result;
          const tx = db.transaction(["state", "assets"], "readonly");
          const state = tx.objectStore("state").get("library");
          const assets = tx.objectStore("assets").getAllKeys();
          tx.oncomplete = () => {
            resolve({ state: state.result, assets: assets.result.map(String) });
            db.close();
          };
          tx.onerror = () => {
            reject(tx.error);
            db.close();
          };
        };
      }),
  );
}

test("a stale tab cannot overwrite a saved channel and can recover after reloading", async ({
  context,
}) => {
  const a = await context.newPage(),
    b = await context.newPage();
  for (const page of [a, b]) {
    await page.goto("/?view=channels");
    await expect(
      page.getByRole("button", { name: "Add channel", exact: true }),
    ).toBeVisible();
  }
  await addChannel(a, "Synthetic channel A");
  await expect(
    a.getByRole("heading", { name: "Synthetic channel A", exact: true }),
  ).toBeVisible();
  const saved = await snapshot(a);
  await addChannel(b, "Synthetic channel B");
  await expect(b.locator(".dialog .error")).toContainText(
    "changed in another tab",
  );
  await expect(b.getByLabel("Channel name", { exact: true })).toHaveValue(
    "Synthetic channel B",
  );
  expect(await snapshot(b)).toEqual(saved);
  await b.getByRole("button", { name: "Cancel", exact: true }).click();
  if (
    await b
      .getByRole("button", { name: "Discard changes", exact: true })
      .count()
  )
    await b
      .getByRole("button", { name: "Discard changes", exact: true })
      .click();
  await b.reload();
  await expect(
    b.getByRole("heading", { name: "Synthetic channel A", exact: true }),
  ).toBeVisible();
  await addChannel(b, "Synthetic channel B");
  await expect(
    b.getByRole("heading", { name: "Synthetic channel B", exact: true }),
  ).toBeVisible();
  await a.reload();
  await expect(
    a.getByRole("heading", { name: "Synthetic channel A", exact: true }),
  ).toBeVisible();
  await expect(
    a.getByRole("heading", { name: "Synthetic channel B", exact: true }),
  ).toBeVisible();
});

test("a stale media import rolls back every asset and preserves another tab's records", async ({
  context,
}) => {
  const stale = await context.newPage(),
    writer = await context.newPage();
  await stale.goto("/?view=import");
  await expect(stale.getByLabel("Choose import files")).toBeAttached();
  const png = Buffer.from(
    await stale.evaluate(() => {
      const c = document.createElement("canvas");
      c.width = 10;
      c.height = 10;
      c.getContext("2d")!.fillRect(0, 0, 10, 10);
      return c.toDataURL("image/png").split(",")[1];
    }),
    "base64",
  );
  await stale.getByLabel("Choose import files").setInputFiles([
    { name: "audit.png", mimeType: "image/png", buffer: png },
    {
      name: "audit.txt",
      mimeType: "text/plain",
      buffer: Buffer.from("Synthetic caption"),
    },
  ]);
  await expect(
    stale.getByRole("button", { name: "Save selected content", exact: true }),
  ).toBeVisible();
  await writer.goto("/?view=channels");
  await addChannel(writer, "Preserved channel");
  await expect(
    writer.getByRole("heading", { name: "Preserved channel", exact: true }),
  ).toBeVisible();
  const saved = await snapshot(writer);
  await stale
    .getByRole("button", { name: "Save selected content", exact: true })
    .click();
  await expect(
    stale.getByText(/Your library changed in another tab/).first(),
  ).toBeVisible();
  expect(await snapshot(stale)).toEqual(saved);
});

test("legacy metadata without a revision upgrades on first save without losing records", async ({
  page,
}) => {
  await page.goto("/?view=channels");
  await addChannel(page, "Legacy channel");
  await expect(
    page.getByRole("heading", { name: "Legacy channel", exact: true }),
  ).toBeVisible();
  const original = await snapshot(page);
  await page.evaluate(
    () =>
      new Promise<void>((resolve, reject) => {
        const request = indexedDB.open("content-hub");
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result,
            tx = db.transaction("state", "readwrite"),
            store = tx.objectStore("state");
          const get = store.get("library");
          get.onsuccess = () => {
            const legacy = get.result;
            delete legacy.revision;
            store.put(legacy);
          };
          tx.oncomplete = () => {
            db.close();
            resolve();
          };
          tx.onerror = () => {
            db.close();
            reject(tx.error);
          };
        };
      }),
  );
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Legacy channel", exact: true }),
  ).toBeVisible();
  await addChannel(page, "New channel");
  await expect(
    page.getByRole("heading", { name: "New channel", exact: true }),
  ).toBeVisible();
  const saved = await snapshot(page);
  expect(saved.state.revision).toBe(1);
  expect(saved.state.value.channels[0]).toEqual(
    original.state.value.channels[0],
  );
  expect(saved.state.value.channels).toHaveLength(2);
});

test("a stale cleanup cannot delete media imported by another tab", async ({
  context,
}) => {
  const stale = await context.newPage(),
    writer = await context.newPage();
  await stale.goto("/?view=settings");
  await expect(
    stale.getByRole("button", { name: "Clean unused files", exact: true }),
  ).toBeVisible();
  await writer.goto("/?view=import");
  const png = Buffer.from(
    await writer.evaluate(() => {
      const c = document.createElement("canvas");
      c.width = 10;
      c.height = 10;
      c.getContext("2d")!.fillRect(0, 0, 10, 10);
      return c.toDataURL("image/png").split(",")[1];
    }),
    "base64",
  );
  await writer.getByLabel("Choose import files").setInputFiles([
    { name: "cleanup.png", mimeType: "image/png", buffer: png },
    {
      name: "cleanup.txt",
      mimeType: "text/plain",
      buffer: Buffer.from("Preserved caption"),
    },
  ]);
  await writer
    .getByRole("button", { name: "Save selected content", exact: true })
    .click();
  await expect
    .poll(async () => (await snapshot(writer)).state?.value.contents.length)
    .toBe(1);
  const saved = await snapshot(writer);
  expect(saved.assets.length).toBeGreaterThan(0);
  stale.on("dialog", (d) => d.accept());
  await stale
    .getByRole("button", { name: "Clean unused files", exact: true })
    .click();
  await expect(
    stale.getByText(/Your library changed in another tab/).first(),
  ).toBeVisible();
  expect(await snapshot(stale)).toEqual(saved);
  await stale.screenshot({
    path: "../../docs/screenshots/concurrency-032-cleanup.png",
    fullPage: true,
  });
});
