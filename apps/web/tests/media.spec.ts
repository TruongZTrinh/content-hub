import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
test("replacement audio and visual adjustments produce a playable audio/video copy", async ({
  page,
}) => {
  test.setTimeout(90000);
  const rate = 22050,
    samples = rate * 2,
    wav = Buffer.alloc(44 + samples * 2);
  wav.write("RIFF", 0);
  wav.writeUInt32LE(36 + samples * 2, 4);
  wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(rate, 24);
  wav.writeUInt32LE(rate * 2, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(samples * 2, 40);
  for (let i = 0; i < samples; i++)
    wav.writeInt16LE(
      Math.round(Math.sin((i * 2 * Math.PI * 440) / rate) * 8192),
      44 + i * 2,
    );
  await page.goto("/?view=processing");
  await page.getByRole("button", { name: /Compatible MP4/ }).click();
  await page.getByText("Audio & visual adjustments", { exact: true }).click();
  await page
    .locator('input[name="replacement-audio"]')
    .setInputFiles({
      name: "synthetic-tone.wav",
      mimeType: "audio/wav",
      buffer: wav,
    });
  await page.getByLabel("Gentle sharpening", { exact: true }).check();
  await page.getByLabel("Brightness", { exact: true }).focus();
  await page.keyboard.press("ArrowRight");
  await page
    .getByLabel("Or choose MP4 files")
    .setInputFiles({
      name: "synthetic-audio-test.mp4",
      mimeType: "video/mp4",
      buffer: readFileSync("tests/fixtures/example.mp4"),
    });
  await expect(
    page.getByRole("button", { name: "Download MP4", exact: true }),
  ).toBeVisible({ timeout: 60000 });
  const output = page.locator(".preview-pair video").last();
  await expect
    .poll(() => output.evaluate((v: HTMLVideoElement) => v.videoWidth))
    .toBe(360);
  const tracks = await output.evaluate(async (video: HTMLVideoElement) => {
    video.muted = true;
    await video.play();
    const stream = (
      video as HTMLVideoElement & { captureStream(): MediaStream }
    ).captureStream();
    const count = stream.getAudioTracks().length;
    stream.getTracks().forEach((t) => t.stop());
    video.pause();
    return count;
  });
  expect(tracks).toBe(1);
});
test("real local FFmpeg inspection, remux, encode, cancellation and original preservation", async ({
  page,
}) => {
  test.setTimeout(180000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/?view=processing");
  await page.getByLabel("Or choose MP4 files").setInputFiles({
    name: "synthetic-original.mp4",
    mimeType: "video/mp4",
    buffer: readFileSync("tests/fixtures/example.mp4"),
  });
  await expect(page.locator(".job-row")).toBeVisible();
  await expect
    .poll(
      async () =>
        (await page.locator(".job-row").innerText()).includes("failed")
          ? await page.locator(".job-row").innerText()
          : await page
              .getByRole("button", { name: "Download MP4", exact: true })
              .count(),
      { timeout: 90000 },
    )
    .toBe(1);
  await expect(
    page.getByRole("button", { name: "Download MP4", exact: true }),
  ).toBeVisible({ timeout: 90000 });
  await expect(page.locator(".metadata-grid").first()).toContainText("h264");
  await page
    .getByRole("button", { name: "Save copy to library", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Saved to library", exact: true }),
  ).toBeDisabled();
  const output = page.locator(".preview-pair video").last();
  await expect
    .poll(() => output.evaluate((v: HTMLVideoElement) => v.videoWidth))
    .toBe(360);
  const originalURL = await page
    .locator(".preview-pair video")
    .first()
    .getAttribute("src");
  await page
    .getByRole("button", { name: "Smaller file", exact: false })
    .click();
  await page.getByLabel("Output height").selectOption("480");
  await page.getByLabel("Or choose MP4 files").setInputFiles({
    name: "synthetic-compressed.mp4",
    mimeType: "video/mp4",
    buffer: readFileSync("tests/fixtures/example.mp4"),
  });
  await expect(
    page.getByRole("button", { name: "Download MP4", exact: true }),
  ).toHaveCount(2, { timeout: 90000 });
  await expect
    .poll(() =>
      page
        .locator(".preview-pair video")
        .last()
        .evaluate((v: HTMLVideoElement) => v.videoHeight),
    )
    .toBe(480);
  expect(
    await page.locator(".preview-pair video").first().getAttribute("src"),
  ).toBe(originalURL);
  await page.getByLabel("Or choose MP4 files").setInputFiles([
    {
      name: "cancel-a.mp4",
      mimeType: "video/mp4",
      buffer: readFileSync("tests/fixtures/example.mp4"),
    },
    {
      name: "cancel-b.mp4",
      mimeType: "video/mp4",
      buffer: readFileSync("tests/fixtures/example.mp4"),
    },
  ]);
  await page
    .getByRole("button", { name: "Cancel", exact: true })
    .last()
    .click();
  await expect(
    page.locator(".job-row").filter({ hasText: "cancel-b.mp4" }),
  ).toContainText("cancelled");
  await expect(
    page.getByRole("button", { name: "Download MP4", exact: true }),
  ).toHaveCount(3, { timeout: 90000 });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.screenshot({
    path: "../../docs/screenshots/media-studio-v2.png",
    fullPage: true,
  });
  expect(errors).toEqual([]);
});
