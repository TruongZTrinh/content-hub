import { describe, it, expect, vi } from "vitest";
import { demoLibrary } from "@content/core";
import { reviewStagedBackup } from "./backup-transaction";
function setup(mapping: Record<string, string> = { original: "managed-new" }) {
  const library = demoLibrary();
  library.contents = library.contents.slice(0, 1);
  library.contents[0].mediaAssetId = "original";
  library.contents[0].assets = [];
  library.contents[0].thumbnailId = "";
  library.tasks = library.tasks.filter(
    (t) => t.contentId === library.contents[0].id,
  );
  const manifest = {
    format: "content-hub-backup",
    version: 1,
    createdAt: "2026-12-02T00:00:00.000Z",
    library,
    assets: [
      {
        id: "original",
        entry: "media/000000.bin",
        name: "image.png",
        mime: "image/png",
        size: 10,
        sha256: "0".repeat(64),
      },
    ],
  };
  const native = {
    copyForRestore: vi.fn(async () => mapping),
    finishRestore: vi.fn(async () => {}),
  };
  return {
    manifest,
    native,
    staged: { token: "synthetic-stage", manifest: JSON.stringify(manifest) },
    safe: (id: string) => id.startsWith("managed-"),
  };
}
describe("native backup activation boundary", () => {
  it("review and cancellation never copy media or save data; closed reviews cannot activate", async () => {
    const f = setup(),
      save = vi.fn(),
      review = await reviewStagedBackup(f.staged, f.native, f.safe);
    expect(f.native.copyForRestore).not.toHaveBeenCalled();
    await review.cancel();
    await review.cancel();
    expect(f.native.finishRestore).toHaveBeenCalledExactlyOnceWith(
      f.staged.token,
      false,
    );
    await expect(review.restore(save)).rejects.toThrow(/closed/);
    expect(save).not.toHaveBeenCalled();
  });
  it("invalid manifests remove their staging area before any copy", async () => {
    const f = setup();
    f.staged.manifest = JSON.stringify({ ...f.manifest, version: 2 });
    await expect(
      reviewStagedBackup(f.staged, f.native, f.safe),
    ).rejects.toThrow();
    expect(f.native.copyForRestore).not.toHaveBeenCalled();
    expect(f.native.finishRestore).toHaveBeenCalledWith(f.staged.token, false);
  });
  it("unsafe destinations and incomplete mappings cannot reach persistence", async () => {
    for (const mapping of [{ original: "external-path" }, {}] as Record<
      string,
      string
    >[]) {
      const f = setup(mapping),
        save = vi.fn(),
        review = await reviewStagedBackup(f.staged, f.native, f.safe);
      await expect(review.restore(save)).rejects.toThrow();
      expect(save).not.toHaveBeenCalled();
      expect(f.native.finishRestore).toHaveBeenCalledWith(
        f.staged.token,
        false,
      );
    }
  });
  it("SQLite save failure rolls back only staged copies and preserves the error", async () => {
    const f = setup(),
      review = await reviewStagedBackup(f.staged, f.native, f.safe);
    await expect(
      review.restore(async () => {
        throw Error("Synthetic database full");
      }),
    ).rejects.toThrow(/database full/);
    expect(f.native.finishRestore).toHaveBeenCalledWith(f.staged.token, false);
  });
  it("successful activation remaps media, preserves captions/tasks and keeps copied files", async () => {
    const f = setup(),
      save = vi.fn(async () => {}),
      review = await reviewStagedBackup(f.staged, f.native, f.safe),
      restored = await review.restore(save);
    expect(restored.contents[0].mediaAssetId).toBe("managed-new");
    expect(restored.contents[0].caption).toBe(
      f.manifest.library.contents[0].caption,
    );
    expect(restored.tasks).toEqual(f.manifest.library.tasks);
    expect(save).toHaveBeenCalledWith(restored);
    expect(f.native.finishRestore).toHaveBeenCalledWith(f.staged.token, true);
    await expect(review.restore(save)).rejects.toThrow(/closed/);
    expect(save).toHaveBeenCalledTimes(1);
  });
});
