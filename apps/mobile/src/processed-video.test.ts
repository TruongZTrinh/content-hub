import { expect, it } from "vitest";
import { contentSchema } from "@content/core";
import { processedVideo, videoTitle } from "./processed-video";

const item = contentSchema.parse({
  id: "synthetic",
  title: "lv_7392260407030762768_20261211074931 (remux)",
  sourceFileName: "lv_7392260407030762768_20261211074931-remux.mp4",
  mediaAssetId: "file:///media/video.mp4",
  caption: "",
  hashtags: [],
  status: "draft",
  createdAt: "2026-12-14",
  updatedAt: "2026-12-14",
  version: 1,
});

it("displays legacy exports without raw preset or numeric source names", () => {
  expect(processedVideo(item)).toEqual({
    title: "Video export",
    quality: "Original quality",
  });
  expect(item.title).toContain("(remux)");
});
it("recognizes new exports while preserving meaningful Unicode titles", () => {
  expect(
    processedVideo({
      ...item,
      title: "Cà phê sáng (Smaller file)",
      classificationReason: "Media studio: compact",
      sourceFileName: "ContentHub_Cà phê sáng-Smaller file.mp4",
    }),
  ).toEqual({ title: "Cà phê sáng", quality: "Smaller file" });
});
it("does not mislabel imported or manually named files as processed", () => {
  expect(processedVideo({ ...item, hash: "imported-hash" })).toBeUndefined();
  expect(
    processedVideo({ ...item, discoveryKey: "folder-file" }),
  ).toBeUndefined();
  expect(
    processedVideo({ ...item, sourceFileName: "different.mp4" }),
  ).toBeUndefined();
});
it("keeps user titles and removes one export suffix for repeat processing", () => {
  expect(videoTitle("Product walkthrough (Compatible MP4)")).toBe(
    "Product walkthrough",
  );
  expect(videoTitle("Summer in Hội An")).toBe("Summer in Hội An");
});
