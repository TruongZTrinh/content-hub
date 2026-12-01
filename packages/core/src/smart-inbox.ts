import type { Channel, ContentItem, FileEntry, Match } from "./index";

export const mediaPattern = /\.(mp4|mov|jpe?g|png|webp)$/i;
export const imagePattern = /\.(jpe?g|png|webp)$/i;
export const documentPattern = /\.(docx|txt|md)$/i;
export function normalizedPath(path: string) {
  return path.replace(/\\/g, "/").normalize("NFKC").toLowerCase();
}
function stem(path: string) {
  return normalizedPath(path)
    .replace(/\.[^/.]+$/, "")
    .replace(/[ _-]+/g, " ")
    .trim();
}

/** Numbered images join a parent only when a caption with that stem exists. */
export function groupFiles(files: FileEntry[]): Match[] {
  const captions = new Set(
    files.filter((f) => documentPattern.test(f.name)).map((f) => stem(f.name)),
  );
  const sequences = new Map<string, number>();
  for (const f of files.filter((f) => imagePattern.test(f.name))) {
    const key = stem(f.name),
      parent = key.replace(/ \d{1,3}$/, "");
    if (parent !== key && !captions.has(key))
      sequences.set(parent, (sequences.get(parent) ?? 0) + 1);
  }
  const groups = new Map<
    string,
    { media: FileEntry[]; documents: FileEntry[] }
  >();
  for (const f of files) {
    if (!mediaPattern.test(f.name) && !documentPattern.test(f.name)) continue;
    let key = stem(f.name);
    const parent = key.replace(/ \d{1,3}$/, "");
    if (
      imagePattern.test(f.name) &&
      parent !== key &&
      !captions.has(key) &&
      (captions.has(parent) || (sequences.get(parent) ?? 0) > 1)
    )
      key = parent;
    const group = groups.get(key) ?? { media: [], documents: [] };
    (documentPattern.test(f.name) ? group.documents : group.media).push(f);
    groups.set(key, group);
  }
  return [...groups].map(([key, group]) => {
    const images = group.media.every((f) => imagePattern.test(f.name));
    const numbers = group.media
      .map((f) => stem(f.name).match(/ (\d{1,3})$/)?.[1])
      .map((n) => (n === undefined ? -1 : Number(n)));
    const carousel =
      group.media.length > 1 &&
      images &&
      numbers.every((n) => n >= 0) &&
      new Set(numbers).size === numbers.length &&
      group.documents.length <= 1;
    if (carousel)
      group.media.sort((a, b) =>
        a.name.localeCompare(b.name, undefined, { numeric: true }),
      );
    return {
      key,
      ...group,
      carousel,
      state:
        group.documents.length > 1 || (group.media.length > 1 && !carousel)
          ? "ambiguous"
          : !group.media.length
            ? "missing-media"
            : !group.documents.length
              ? "missing-caption"
              : "matched",
    };
  });
}

export function parseCaption(text: string) {
  const originalCaptionText = text
    .replace(/^\uFEFF/, "")
    .replace(/\r\n?/g, "\n");
  const hashtags = [
    ...new Set(originalCaptionText.match(/#[\p{L}\p{M}\p{N}_]+/gu) ?? []),
  ];
  const lines = originalCaptionText.split("\n");
  const credit =
    /©|\bcredits?\b|attribution|\bCC (?:BY|0)\b|🎥|nguồn|tác giả/iu;
  const attribution = lines.filter((l) => credit.test(l)).join("\n");
  const license =
    originalCaptionText.match(
      /\bCC (?:BY(?:-NC)?(?:-SA|-ND)?|0)(?:\s+\d\.\d)?\b/i,
    )?.[0] ??
    lines
      .find((l) => /^(?:license|giấy phép)\s*:/iu.test(l))
      ?.replace(/^[^:]+:\s*/, "") ??
    "";
  const sourceUrl =
    originalCaptionText
      .match(/https?:\/\/[^\s<>]+/i)?.[0]
      ?.replace(/[),.;]+$/, "") ?? "";
  const explicitChannel =
    lines
      .find((l) => /^(?:channel|kênh)\s*:/iu.test(l))
      ?.replace(/^[^:]+:\s*/, "")
      .trim() ?? "";
  const publishingNotes = lines
    .filter((l) => /^(?:notes?|ghi chú)\s*:/iu.test(l))
    .join("\n");
  const caption = lines
    .filter(
      (l) =>
        !credit.test(l) &&
        !/^(?:channel|kênh|notes?|ghi chú|license|giấy phép|source|nguồn)\s*:/iu.test(
          l,
        ),
    )
    .map((l) => l.replace(/#[\p{L}\p{M}\p{N}_]+/gu, "").trimEnd())
    .join("\n")
    .trim();
  // Language alone never assigns a channel. Uncertain scripts remain "other".
  const language: ContentItem["language"] =
    /[ăâđêôơưĂÂĐÊÔƠƯ\u1EA0-\u1EF9]/u.test(caption)
      ? "vi"
      : /[a-z]{2}/i.test(caption)
        ? "en"
        : "other";
  return {
    caption,
    hashtags,
    attribution,
    sourceUrl,
    license,
    explicitChannel,
    publishingNotes,
    originalCaptionText,
    language,
  };
}

export function classifyChannel(
  channels: Channel[],
  input: {
    path: string;
    text: string;
    selectedChannelId?: string;
    mappedChannelId?: string;
  },
) {
  const selected = input.selectedChannelId || input.mappedChannelId;
  if (selected && channels.some((c) => c.id === selected))
    return {
      channelId: selected,
      reason: input.selectedChannelId
        ? "Selected by you"
        : "Mapped source folder",
    };
  const parsed = parseCaption(input.text),
    path = normalizedPath(input.path);
  const candidates = channels
    .map((channel) => {
      let score = 0,
        reason = "";
      if (
        parsed.explicitChannel &&
        [channel.id, channel.name, channel.username].some(
          (v) =>
            v && normalizedPath(v) === normalizedPath(parsed.explicitChannel),
        )
      ) {
        score = 1000;
        reason = "Channel metadata in caption";
      }
      if (
        channel.folderMappings.some((folder) => {
          const p = normalizedPath(folder).replace(/\/$/, "");
          return p && (path === p || path.startsWith(p + "/"));
        })
      ) {
        score = 2000;
        reason = "Mapped folder";
      }
      const words = new Set(
        (input.text + " " + input.path)
          .normalize("NFKC")
          .toLowerCase()
          .match(/[\p{L}\p{M}\p{N}]+/gu) ?? [],
      );
      const hits = channel.keywords.filter((k) =>
        words.has(k.replace(/^#/, "").toLowerCase()),
      );
      if (hits.length && score < 1000) {
        score =
          10 + hits.length + (channel.language === parsed.language ? 2 : 0);
        reason = `Configured keywords: ${hits.join(", ")}`;
      }
      return { channelId: channel.id, score, reason };
    })
    .filter((c) => c.score > 0)
    .sort((a, b) => b.score - a.score);
  if (!candidates.length)
    return { channelId: "", reason: "No matching channel rule" };
  if (candidates[0].score === candidates[1]?.score)
    return {
      channelId: "",
      reason: "Multiple channels match; choose a channel",
    };
  return candidates[0];
}

export function contentAssets(c: ContentItem) {
  return c.assets.length
    ? c.assets
    : c.mediaAssetId
      ? [
          {
            id: c.mediaAssetId,
            filename: c.sourceFileName,
            mimeType: mimeFor(c.sourceFileName),
            hash: c.hash,
          },
        ]
      : [];
}
export function mimeFor(name: string) {
  return /\.mp4$/i.test(name)
    ? "video/mp4"
    : /\.mov$/i.test(name)
      ? "video/quicktime"
      : /\.png$/i.test(name)
        ? "image/png"
        : /\.webp$/i.test(name)
          ? "image/webp"
          : "image/jpeg";
}
export function validateMedia(bytes: Uint8Array, name: string) {
  const ascii = (a: number, b: number) =>
    String.fromCharCode(...bytes.slice(a, b));
  const valid = /\.png$/i.test(name)
    ? [137, 80, 78, 71, 13, 10, 26, 10].every((v, i) => bytes[i] === v)
    : /\.jpe?g$/i.test(name)
      ? bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255
      : /\.webp$/i.test(name)
        ? ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP"
        : /\.(mp4|mov)$/i.test(name)
          ? ascii(4, 8) === "ftyp" ||
            (/\.mov$/i.test(name) &&
              ["moov", "mdat", "wide"].includes(ascii(4, 8)))
          : false;
  if (!valid)
    throw Error(`${name}: file signature does not match its media format.`);
}

export type IndexedFile = {
  uri: string;
  name: string;
  size: number;
  modified: number;
  fingerprint: string;
  contentId?: string;
  text?: string;
  error?: string;
};
export function fileFingerprint(
  f: Pick<IndexedFile, "uri" | "size" | "modified">,
) {
  return `${f.uri}|${f.size}|${f.modified}`;
}
export function isCompleteFile(
  f: { name: string; size: number; modified: number },
  now = Date.now(),
) {
  return (
    !/\.(part|tmp|crdownload|download)$/i.test(f.name) &&
    f.size > 0 &&
    (!f.modified || now - f.modified >= 2000)
  );
}
