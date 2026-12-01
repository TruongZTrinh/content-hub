import { expect, it } from "vitest";
import {
  ffmpegArguments,
  processingSchema,
  assertMediaBudget,
} from "./media-engine";
import { demoLibrary, validateLibrary } from "./index";
it("preserves originals and rights metadata, and only remuxes on request", () => {
  const args = ffmpegArguments(
    processingSchema.parse({ preset: "remux", cleanTechnicalMetadata: true }),
  );
  expect(args).toContain("copy");
  expect(args).toContain("output.mp4");
  expect(args).toContain("input.mp4");
  expect(args.join(" ")).toContain("-map_metadata 0");
  expect(args.join(" ")).not.toContain("-map_metadata -1");
  expect(args).not.toContain("libx264");
});
it("rejects incompatible effects, invalid trims and unsafe memory budgets", () => {
  expect(() =>
    ffmpegArguments(processingSchema.parse({ preset: "remux", height: "720" })),
  ).toThrow();
  expect(() =>
    processingSchema.parse({ preset: "compact", start: 4, end: 2 }),
  ).toThrow();
  expect(() =>
    processingSchema.parse({ preset: "compact", volume: Infinity }),
  ).toThrow();
  expect(() => assertMediaBudget(129 * 1024 * 1024)).toThrow();
  const args = ffmpegArguments(
    processingSchema.parse({
      preset: "compact",
      aspect: "portrait",
      mute: true,
    }),
  );
  expect(args).toContain("libx264");
  expect(args).toContain("-an");
  expect(args).toContain("28");
});
it("loads V1 content with safe organization defaults", () => {
  const old = JSON.parse(JSON.stringify(demoLibrary()));
  old.schemaVersion = 1;
  for (const c of old.contents) {
    delete c.folder;
    delete c.tags;
    delete c.fileSize;
    delete c.width;
    delete c.height;
  }
  const opened = validateLibrary(old);
  expect(opened.schemaVersion).toBe(3);
  expect(opened.contents[0].folder).toBe("");
  expect(opened.contents[0].tags).toEqual([]);
});
