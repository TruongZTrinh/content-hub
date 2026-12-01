import { it, expect } from "vitest";
import JSZip from "jszip";
import {
  matchFiles,
  normalizeFilename,
  captionParts,
  demoLibrary,
  publishTask,
  validateLibrary,
  type FileEntry,
} from "./index";
import { extractDocx, unpack, safePath } from "./import-engine";
const entry = (name: string): FileEntry => ({
  name,
  size: 1,
  bytes: async () => new Uint8Array(1),
});
it("matches normalized filenames without guessing ambiguous pairs", () => {
  const rows = matchFiles(
    [
      "Video_14.MP4",
      "video-14.docx",
      "clip.mp4",
      "clip.txt",
      "clip.docx",
      "orphan.txt",
    ].map(entry),
  );
  expect(rows.find((r) => r.key === "video 14")?.state).toBe("matched");
  expect(rows.find((r) => r.key === "clip")?.state).toBe("ambiguous");
  expect(rows.find((r) => r.key === "orphan")?.state).toBe("missing-media");
  expect(normalizeFilename("C:\\cats\\Café_01.MP4")).toBe("café 01");
});
it("preserves Unicode, emoji, line breaks and attribution in DOCX", async () => {
  const zip = new JSZip();
  zip.file(
    "word/document.xml",
    '<w:document xmlns:w="word"><w:body><w:p><w:r><w:t>Tiếng Việt 🐱 &amp; cats</w:t></w:r><w:r><w:br/><w:t>#mèo #cats</w:t></w:r></w:p><w:p><w:r><w:t>🎥 Example · CC BY-SA 4.0</w:t></w:r></w:p></w:body></w:document>',
  );
  const text = await extractDocx(
    await zip.generateAsync({ type: "uint8array" }),
  );
  expect(text).toBe(
    "Tiếng Việt 🐱 & cats\n#mèo #cats\n🎥 Example · CC BY-SA 4.0",
  );
  expect(captionParts(text).hashtags).toEqual(["#mèo", "#cats"]);
  expect(captionParts(text).attribution).toContain("CC BY-SA");
});
it("rejects path traversal, XML entities and excessive compression", async () => {
  expect(safePath("../private")).toBe(false);
  expect(safePath("C:\\private")).toBe(false);
  const bad = new JSZip();
  bad.file("../bad.txt", "no");
  await expect(
    unpack(await bad.generateAsync({ type: "uint8array" })),
  ).rejects.toThrow();
  const bomb = new JSZip();
  bomb.file("big.txt", "x".repeat(1000000));
  await expect(
    unpack(
      await bomb.generateAsync({ type: "uint8array", compression: "DEFLATE" }),
    ),
  ).rejects.toThrow();
  const xml = new JSZip();
  xml.file(
    "word/document.xml",
    '<!DOCTYPE x [<!ENTITY a "bad">]><w:document>&a;</w:document>',
  );
  await expect(
    extractDocx(await xml.generateAsync({ type: "uint8array" })),
  ).rejects.toThrow();
});
it("publication requires confirmation and changes only one channel task", () => {
  const d = demoLibrary();
  d.tasks.push({
    ...d.tasks[0],
    id: "another-channel",
    channelId: d.channels[1].id,
  });
  expect(() => publishTask(d, d.tasks[0].id, false)).toThrow();
  const next = publishTask(d, d.tasks[0].id, true);
  expect(next.tasks[0].status).toBe("published");
  expect(next.tasks.at(-1)?.status).toBe("pending");
  expect(() => validateLibrary(next)).not.toThrow();
});
it("rejects restored metadata with missing references or duplicate IDs", () => {
  const d = demoLibrary();
  d.tasks[0].channelId = "missing";
  expect(() => validateLibrary(d)).toThrow();
  const next = demoLibrary();
  next.contents.push(next.contents[0]);
  expect(() => validateLibrary(next)).toThrow();
});

it("captures publishing text without rewriting a previously prepared snapshot", () => {
  const library = demoLibrary(),
    id = library.tasks[0].id;
  library.tasks[0].publishingText = "Prepared caption with original credit";
  library.contents[0].caption = "A later caption revision";
  const next = publishTask(library, id, true);
  expect(next.tasks[0].publishingText).toBe(
    "Prepared caption with original credit",
  );
  expect(() => publishTask(next, id, true)).toThrow();
  expect(() => publishTask(library, "missing", true)).toThrow();
});
