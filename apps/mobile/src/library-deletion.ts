import { contentAssets, type Library } from "@content/core";

export function removeLibraryItems(library: Library, ids: readonly string[]) {
  const selected = new Set(ids);
  const removed = library.contents.filter((item) => selected.has(item.id));
  const contents = library.contents.filter((item) => !selected.has(item.id));
  const referenced = new Set(
    contents.flatMap((item) => [
      ...contentAssets(item).map((asset) => asset.id),
      item.thumbnailId,
    ]),
  );
  const files = [
    ...new Set(
      removed.flatMap((item) => [
        ...contentAssets(item).map((asset) => asset.id),
        item.thumbnailId,
      ]),
    ),
  ].filter((uri) => uri !== "" && !referenced.has(uri));
  return {
    library: {
      ...library,
      contents,
      tasks: library.tasks.filter((task) => !selected.has(task.contentId)),
    },
    files,
    count: removed.length,
  };
}
