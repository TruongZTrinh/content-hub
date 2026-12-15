import { expect, it } from "vitest";
import { contentSchema, emptyLibrary } from "@content/core";
import { removeLibraryItems } from "./library-deletion";

const item = (id: string, media = `file:///media/${id}.mp4`) =>
  contentSchema.parse({
    id,
    title: id,
    sourceFileName: `${id}.mp4`,
    mediaAssetId: media,
    thumbnailId: `file:///media/${id}.jpg`,
    caption: "",
    hashtags: [],
    status: "draft",
    createdAt: "2026-12-14",
    updatedAt: "2026-12-14",
    version: 1,
  });
it("removes selected exports and their tasks while preserving other items and sources", () => {
  const library = {
    ...emptyLibrary(),
    contents: [item("one"), item("two"), item("original")],
    tasks: [
      {
        id: "one-task",
        contentId: "one",
        channelId: "channel",
        status: "pending" as const,
      },
      {
        id: "original-task",
        contentId: "original",
        channelId: "channel",
        status: "published" as const,
        publishedAt: "2026-12-14T01:00:00Z",
      },
    ],
  };
  const result = removeLibraryItems(library, ["one", "two"]);
  expect(result.count).toBe(2);
  expect(result.library.contents.map((content) => content.id)).toEqual([
    "original",
  ]);
  expect(result.library.tasks.map((task) => task.id)).toEqual([
    "original-task",
  ]);
  expect(result.files).toEqual([
    "file:///media/one.mp4",
    "file:///media/one.jpg",
    "file:///media/two.mp4",
    "file:///media/two.jpg",
  ]);
  expect(result.library.sources).toBe(library.sources);
  expect(library.contents).toHaveLength(3);
});
it("keeps shared media and thumbnails still referenced by a retained item", () => {
  const first = item("first", "file:///media/shared.mp4");
  const second = {
    ...item("second", first.mediaAssetId),
    thumbnailId: first.thumbnailId,
  };
  const result = removeLibraryItems(
    { ...emptyLibrary(), contents: [first, second] },
    [first.id],
  );
  expect(result.files).toEqual([]);
  expect(result.library.contents).toEqual([second]);
});
it("handles stale selections and deduplicates cleanup paths", () => {
  const first = item("first");
  const second = {
    ...item("second", first.mediaAssetId),
    thumbnailId: first.thumbnailId,
  };
  const result = removeLibraryItems(
    { ...emptyLibrary(), contents: [first, second] },
    [first.id, second.id, first.id, "missing"],
  );
  expect(result.count).toBe(2);
  expect(result.files).toEqual([first.mediaAssetId, first.thumbnailId]);
});
