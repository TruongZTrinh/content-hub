import type { ContentItem } from "@content/core";

export const exportLabels = {
  remux: "Original quality",
  compact: "Smaller file",
  compatible: "Compatible MP4",
} as const;
export type ExportPreset = keyof typeof exportLabels;

export function videoTitle(title: string): string {
  const base = title
    .replace(
      /\s*\((?:remux|compact|compatible|Original quality|Smaller file|Compatible MP4)\)$/i,
      "",
    )
    .trim();
  return /^(?:(?:lv|video|vid)[_ -]*)?[\d_ -]{12,}$/i.test(base)
    ? "Video export"
    : base || "Video export";
}

export function processedVideo(content: ContentItem) {
  const marker = /^Media studio: (remux|compact|compatible)$/.exec(
    content.classificationReason,
  );
  // Identify existing studio exports conservatively without rewriting user records.
  const legacy =
    !content.discoveryKey && !content.hash && content.assets.length === 0
      ? /\((remux|compact|compatible)\)$/.exec(content.title)
      : null;
  const preset = (marker?.[1] ?? legacy?.[1]) as ExportPreset | undefined;
  if (!preset || !/\.mp4$/i.test(content.sourceFileName)) return undefined;
  if (!marker && !content.sourceFileName.endsWith(`-${preset}.mp4`))
    return undefined;
  return { title: videoTitle(content.title), quality: exportLabels[preset] };
}
