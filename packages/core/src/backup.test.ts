import { describe, it, expect } from "vitest";
import { emptyLibrary, demoLibrary } from "./index";
import {
  validateBackupManifest,
  remapBackupLibrary,
  referencedAssetIds,
} from "./backup";
function fixture() {
  const library = demoLibrary();
  const content = library.contents[0];
  content.mediaAssetId = "original";
  content.assets = [
    { id: "original", filename: "ảnh.png", mimeType: "image/png", hash: "" },
  ];
  content.thumbnailId = "thumb";
  library.contents = [content];
  library.tasks = library.tasks.filter((t) => t.contentId === content.id);
  return {
    format: "content-hub-backup",
    version: 1,
    createdAt: "2026-12-02T00:00:00.000Z",
    library,
    assets: ["original", "thumb"].map((id, i) => ({
      id,
      entry: `media/${String(i).padStart(6, "0")}.bin`,
      name: "ảnh.png",
      mime: "image/png",
      size: 10,
      sha256: "a".repeat(64),
    })),
  };
}
describe("complete backup manifest", () => {
  it("includes a distinct primary-media reference as well as ordered carousel assets", () => {
    const f = fixture();
    f.library.contents[0].mediaAssetId = "primary";
    expect(referencedAssetIds(f.library)).toEqual([
      "primary",
      "original",
      "thumb",
    ]);
    expect(() => validateBackupManifest(f)).toThrow(/every referenced/);
  });

  it("accepts empty libraries and rejects future formats", () => {
    const manifest = { ...fixture(), library: emptyLibrary(), assets: [] };
    expect(validateBackupManifest(manifest).library.contents).toEqual([]);
    expect(() => validateBackupManifest({ ...manifest, version: 2 })).toThrow();
  });
  it("requires all media and thumbnails without duplicate or unused entries", () => {
    const f = fixture();
    expect(referencedAssetIds(f.library)).toEqual(["original", "thumb"]);
    expect(() =>
      validateBackupManifest({ ...f, assets: f.assets.slice(0, 1) }),
    ).toThrow(/every referenced/);
    expect(() =>
      validateBackupManifest({ ...f, assets: [f.assets[0], f.assets[0]] }),
    ).toThrow(/duplicate/);
    expect(() =>
      validateBackupManifest({
        ...f,
        assets: [
          ...f.assets,
          { ...f.assets[1], id: "extra", entry: "media/000002.bin" },
        ],
      }),
    ).toThrow(/unused/);
  });
  it("rejects unsafe paths, oversized entries and malformed digests", () => {
    for (const change of [
      { entry: "../media.bin" },
      { entry: "C:/media.bin" },
      { size: 251 * 1024 * 1024 },
      { sha256: "invalid" },
    ]) {
      const f = fixture();
      expect(() =>
        validateBackupManifest({
          ...f,
          assets: [{ ...f.assets[0], ...change }, f.assets[1]],
        }),
      ).toThrow();
    }
  });
  it("remaps references while preserving captions, tasks and history; source grants require reconnection", () => {
    const f = fixture();
    f.library.sources = [
      {
        id: "source",
        uri: "content://old-device",
        name: "Source",
        channelId: "",
        lastScan: "yesterday",
        error: "",
        files: [],
      },
    ];
    const manifest = validateBackupManifest(f),
      ids = new Map([
        ["original", "new-original"],
        ["thumb", "new-thumb"],
      ]);
    const restored = remapBackupLibrary(manifest, ids);
    expect(restored.contents[0].mediaAssetId).toBe("new-original");
    expect(restored.contents[0].assets[0].id).toBe("new-original");
    expect(restored.contents[0].thumbnailId).toBe("new-thumb");
    expect(restored.contents[0].caption).toBe(
      manifest.library.contents[0].caption,
    );
    expect(restored.tasks).toEqual(manifest.library.tasks);
    expect(restored.sources[0].uri).toBe("");
    expect(manifest.library.sources[0].uri).toBe("content://old-device");
    expect(() =>
      remapBackupLibrary(
        manifest,
        new Map([
          ["original", "same"],
          ["thumb", "same"],
        ]),
      ),
    ).toThrow(/Invalid/);
  });
});
