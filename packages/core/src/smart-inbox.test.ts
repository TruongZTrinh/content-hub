import { describe, expect, it } from "vitest";
import {
  channelSchema,
  contentAssets,
  contentSchema,
  demoLibrary,
  emptyLibrary,
  fileFingerprint,
  fullCaption,
  isCompleteFile,
  matchFiles,
  parseCaption,
  classifyChannel,
  validateLibrary,
  validateMedia,
  type FileEntry,
} from "./index";
const file = (name: string): FileEntry => ({
  name,
  size: 10,
  bytes: async () => new Uint8Array(10),
});
const channel = (id: string, language = "en", keywords = ["cats"]) =>
  channelSchema.parse({
    id,
    name: id,
    username: "@" + id,
    platform: "TikTok",
    language,
    keywords,
  });

describe("deterministic Inbox matching", () => {
  it("keeps identical basenames in separate folders and orders a carousel numerically", () => {
    const groups = matchFiles(
      [
        "Cats/post.MP4",
        "Cats/post.txt",
        "Tech/post.mov",
        "Tech/post.md",
        "Outfit/set_10.webp",
        "Outfit/set_02.png",
        "Outfit/set_01.jpg",
        "Outfit/set.docx",
      ].map(file),
    );
    expect(groups).toHaveLength(3);
    expect(groups.every((g) => g.state === "matched")).toBe(true);
    expect(groups.find((g) => g.carousel)?.media.map((f) => f.name)).toEqual([
      "Outfit/set_01.jpg",
      "Outfit/set_02.png",
      "Outfit/set_10.webp",
    ]);
  });
  it("never guesses between two captions, videos or conflicting image numbers", () => {
    for (const names of [
      ["x.mp4", "x.mov", "x.txt"],
      ["x_01.jpg", "x_1.png", "x.txt"],
      ["x.jpg", "x.docx", "x.txt"],
    ])
      expect(matchFiles(names.map(file))[0].state).toBe("ambiguous");
  });
  it("does not steal an image with an exact caption into a carousel", () => {
    const groups = matchFiles(
      ["set_01.jpg", "set_01.txt", "set_02.jpg", "set.txt"].map(file),
    );
    expect(groups).toHaveLength(2);
    expect(groups.find((g) => g.key === "set 01")?.media).toHaveLength(1);
  });
});
describe("local caption and channel preparation", () => {
  it("extracts Unicode text, credit, license, metadata and keeps an exact original", () => {
    const text =
      "Operation 🫘\r\nSecond paragraph\r\n\r\n#cats #mèo #cats\r\n🎥 FASTILY · CC BY-SA 4.0\r\nSource: https://example.com/cat\r\nChannel: Cats EN\r\nNotes: Check account";
    const parsed = parseCaption(text);
    expect(parsed.caption).toBe("Operation 🫘\nSecond paragraph");
    expect(parsed.hashtags).toEqual(["#cats", "#mèo"]);
    expect(parsed.license).toBe("CC BY-SA 4.0");
    expect(parsed.attribution).toContain("FASTILY");
    expect(parsed.sourceUrl).toBe("https://example.com/cat");
    expect(parsed.explicitChannel).toBe("Cats EN");
    expect(parsed.originalCaptionText).toBe(text.replace(/\r\n/g, "\n"));
    expect(fullCaption(parsed)).toContain("FASTILY");
  });
  it("uses configured signals, preserves user choice and refuses language-only guesses", () => {
    const channels = [
      channel("Cats EN"),
      channel("Cats VN", "vi"),
      channel("Tech", "en", ["redmi"]),
    ];
    expect(
      classifyChannel(channels, {
        path: "post.jpg",
        text: "English prose with no topic",
      }).channelId,
    ).toBe("");
    expect(
      classifyChannel(channels, {
        path: "post.jpg",
        text: "Chú mèo đáng yêu #cats",
      }).channelId,
    ).toBe("Cats VN");
    expect(
      classifyChannel(channels, {
        path: "post.jpg",
        text: "#cats",
        selectedChannelId: "Tech",
      }).channelId,
    ).toBe("Tech");
    expect(
      classifyChannel(channels, {
        path: "post.jpg",
        text: "Channel: Tech\n#cats",
      }).channelId,
    ).toBe("Tech");
  });
  it("requires a complete path boundary for folder rules and reports ties", () => {
    const channels = [
      { ...channel("A"), folderMappings: ["Inbox/Cats"] },
      { ...channel("B"), folderMappings: ["Inbox/Cats"] },
    ];
    expect(
      classifyChannel(channels, { path: "Inbox/Cats/video.mp4", text: "" })
        .reason,
    ).toMatch(/Multiple/);
    expect(
      classifyChannel(channels, { path: "Inbox/CatsOther/video.mp4", text: "" })
        .channelId,
    ).toBe("");
    expect(
      classifyChannel(channels.slice(0, 1), {
        path: "Inbox/Cats/video.mp4",
        text: "",
      }).channelId,
    ).toBe("A");
  });
});
describe("safe discovery and migrations", () => {
  it("defers fresh downloads and ignores empty or temporary files", () => {
    expect(
      isCompleteFile({ name: "x.mp4", size: 10, modified: 9500 }, 10000),
    ).toBe(false);
    expect(
      isCompleteFile({ name: "x.mp4", size: 10, modified: 7000 }, 10000),
    ).toBe(true);
    expect(isCompleteFile({ name: "x.mp4.part", size: 10, modified: 0 })).toBe(
      false,
    );
    expect(isCompleteFile({ name: "x.mp4", size: 0, modified: 0 })).toBe(false);
    expect(fileFingerprint({ uri: "a", size: 10, modified: 3 })).not.toBe(
      fileFingerprint({ uri: "a", size: 10, modified: 4 }),
    );
  });
  it("checks magic bytes rather than trusting a media extension", () => {
    expect(() =>
      validateMedia(new TextEncoder().encode("not a photo"), "x.jpg"),
    ).toThrow(/signature/);
    expect(() =>
      validateMedia(new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), "x.png"),
    ).not.toThrow();
    expect(() =>
      validateMedia(new Uint8Array([0, 0, 0, 20, 102, 116, 121, 112]), "x.mov"),
    ).not.toThrow();
  });
  it("migrates older data without losing content or channel history and rejects future schemas", () => {
    const library = demoLibrary();
    for (const version of [1, 2]) {
      const old = JSON.parse(
        JSON.stringify({ ...library, schemaVersion: version }),
      );
      delete old.sources;
      old.contents.forEach((c: Record<string, unknown>) => delete c.assets);
      const restored = validateLibrary(old);
      expect(restored.tasks).toEqual(library.tasks);
      expect(restored.contents[0].caption).toBe(library.contents[0].caption);
      expect(restored.sources).toEqual([]);
    }
    expect(() =>
      validateLibrary({ ...emptyLibrary(), schemaVersion: 999 }),
    ).toThrow();
    const legacy = contentSchema.parse({
      ...library.contents[0],
      mediaAssetId: "old-id",
      sourceFileName: "photo.jpg",
    });
    expect(contentAssets(legacy)[0].id).toBe("old-id");
  });
});
