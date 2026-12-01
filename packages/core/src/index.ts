import { z } from "zod";
import { groupFiles, parseCaption } from "./smart-inbox";
export * from "./smart-inbox";
export const channelSchema = z.object({
  id: z.string(),
  name: z.string().trim().min(1).max(120),
  username: z.string().max(120),
  platform: z.enum(["TikTok", "YouTube", "Instagram", "Other"]),
  profileUrl: z
    .union([z.literal(""), z.url().refine((v) => /^https?:\/\//i.test(v))])
    .default(""),
  color: z
    .string()
    .regex(/^#[a-fA-F0-9]{6}$/)
    .default("#0f766e"),
  folderMappings: z.array(z.string().max(500)).max(50).default([]),
  keywords: z.array(z.string().max(80)).max(100).default([]),
  category: z.string().max(120).default(""),
  language: z.enum(["en", "vi", "other"]).default("en"),
  notes: z.string().max(4000).default(""),
});
export type Channel = z.infer<typeof channelSchema>;
export const contentSchema = z.object({
  id: z.string(),
  title: z.string().trim().min(1).max(200),
  sourceFileName: z.string(),
  mediaAssetId: z.string(),
  assets: z
    .array(
      z.object({
        id: z.string().min(1),
        filename: z.string(),
        mimeType: z.string(),
        hash: z.string().default(""),
      }),
    )
    .max(100)
    .default([]),
  originalCaptionText: z.string().max(40000).default(""),
  publishingNotes: z.string().max(4000).default(""),
  classificationReason: z.string().default(""),
  discoveryKey: z.string().default(""),
  thumbnailId: z.string().default(""),
  caption: z.string().max(40000),
  hashtags: z.array(z.string()),
  attribution: z.string().default(""),
  sourceUrl: z.string().default(""),
  license: z.string().default(""),
  language: z.enum(["vi", "en", "other"]).default("en"),
  folder: z.string().trim().max(120).default(""),
  tags: z.array(z.string().max(60)).max(30).default([]),
  fileSize: z.number().nonnegative().default(0),
  width: z.number().nonnegative().default(0),
  height: z.number().nonnegative().default(0),
  status: z.enum(["draft", "ready", "archived"]),
  duration: z.number().nonnegative().default(0),
  hash: z.string().default(""),
  createdAt: z.string(),
  updatedAt: z.string(),
  version: z.number().int().positive(),
});
export type ContentItem = z.infer<typeof contentSchema>;
export const taskSchema = z
  .object({
    id: z.string(),
    contentId: z.string(),
    channelId: z.string(),
    status: z.enum(["pending", "scheduled", "published", "cancelled"]),
    scheduledAt: z.string().optional(),
    publishedAt: z.string().optional(),
    publishedUrl: z.string().optional(),
    publishingText: z.string().max(40000).optional(),
    preparedAt: z.string().optional(),
  })
  .superRefine((v, ctx) => {
    if (
      v.status === "scheduled" &&
      (!v.scheduledAt || !Number.isFinite(Date.parse(v.scheduledAt)))
    )
      ctx.addIssue({
        code: "custom",
        message: "Choose a valid schedule date.",
      });
    if (
      v.status === "published" &&
      (!v.publishedAt || !Number.isFinite(Date.parse(v.publishedAt)))
    )
      ctx.addIssue({
        code: "custom",
        message: "Published tasks require a timestamp.",
      });
  });
export type PublishingTask = z.infer<typeof taskSchema>;
export const librarySchema = z.object({
  schemaVersion: z.literal(3),
  sources: z
    .array(
      z.object({
        id: z.string(),
        uri: z.string(),
        name: z.string(),
        channelId: z.string().default(""),
        lastScan: z.string().default(""),
        error: z.string().default(""),
        files: z
          .array(
            z.object({
              uri: z.string(),
              name: z.string(),
              size: z.number().nonnegative(),
              modified: z.number().nonnegative(),
              fingerprint: z.string(),
              contentId: z.string().optional(),
              text: z.string().max(40000).optional(),
              error: z.string().optional(),
            }),
          )
          .max(500),
      }),
    )
    .max(30)
    .default([]),
  contents: z.array(contentSchema),
  channels: z.array(channelSchema),
  tasks: z.array(taskSchema),
  templates: z.array(
    z.object({ id: z.string(), name: z.string().min(1), text: z.string() }),
  ),
});
export type Library = z.infer<typeof librarySchema>;
export const emptyLibrary = (): Library => ({
  schemaVersion: 3,
  sources: [],
  contents: [],
  channels: [],
  tasks: [],
  templates: [],
});
export function validateLibrary(v: unknown): Library {
  if (
    v &&
    typeof v === "object" &&
    "schemaVersion" in v &&
    (v.schemaVersion === 1 || v.schemaVersion === 2)
  )
    v = { ...v, schemaVersion: 3 };
  const d = librarySchema.parse(v);
  for (const k of ["contents", "channels", "tasks", "templates"] as const)
    if (new Set(d[k].map((x) => x.id)).size !== d[k].length)
      throw Error(`Duplicate ${k} IDs`);
  if (
    d.tasks.some(
      (t) =>
        !d.contents.some((c) => c.id === t.contentId) ||
        !d.channels.some((c) => c.id === t.channelId),
    )
  )
    throw Error("A publishing task refers to a missing record.");
  return d;
}
export function normalizeFilename(name: string): string {
  return name
    .replace(/\\/g, "/")
    .split("/")
    .pop()!
    .replace(/\.[^.]+$/, "")
    .normalize("NFKC")
    .toLocaleLowerCase()
    .replace(/[\s_\-]+/g, " ")
    .trim();
}
export type FileEntry = {
  name: string;
  size: number;
  bytes: () => Promise<Uint8Array>;
};
export type Match = {
  key: string;
  media: FileEntry[];
  documents: FileEntry[];
  carousel?: boolean;
  state: "matched" | "missing-caption" | "missing-media" | "ambiguous";
};
export function matchFiles(files: FileEntry[]): Match[] {
  return groupFiles(files);
}
export function captionParts(text: string) {
  // Keep the editing surface lossless; structured fields supplement the original.
  return { ...parseCaption(text), caption: text.replace(/\r\n?/g, "\n") };
}
export function fullCaption(
  c: Pick<ContentItem, "caption" | "hashtags" | "attribution">,
) {
  return [
    c.caption,
    ...[
      c.hashtags.filter((t) => !c.caption.includes(t)).join(" "),
      c.attribution && !c.caption.includes(c.attribution) ? c.attribution : "",
    ].filter(Boolean),
  ]
    .filter(Boolean)
    .join("\n\n");
}
export function publishTask(
  library: Library,
  id: string,
  confirmed: boolean,
  url = "",
): Library {
  if (!confirmed) throw Error("Confirm that you published in the target app.");
  if (url && !/^https?:\/\//i.test(url))
    throw Error("Use an HTTP or HTTPS post URL.");
  const task = library.tasks.find((t) => t.id === id);
  if (!task || task.status === "cancelled" || task.status === "published")
    throw Error("Choose an unpublished active task.");
  return {
    ...library,
    tasks: library.tasks.map((t) =>
      t.id === id
        ? taskSchema.parse({
            ...t,
            status: "published",
            publishingText:
              t.publishingText ||
              fullCaption(library.contents.find((c) => c.id === t.contentId)!),
            publishedAt: new Date().toISOString(),
            publishedUrl: url,
          })
        : t,
    ),
  };
}
export function demoLibrary(): Library {
  const d = emptyLibrary(),
    at = new Date().toISOString();
  d.channels = [
    {
      id: "cats",
      name: "Cats English",
      username: "@cats.example",
      platform: "TikTok",
      profileUrl: "https://www.tiktok.com/",
      color: "#8b5cf6",
    },
    {
      id: "tech",
      name: "TPT Tech",
      username: "@tpt.tech",
      platform: "TikTok",
      profileUrl: "https://www.tiktok.com/",
      color: "#2563eb",
    },
    {
      id: "home",
      name: "TPT Home",
      username: "@tpt.home",
      platform: "TikTok",
      profileUrl: "https://www.tiktok.com/",
      color: "#c2410c",
    },
  ].map((c) => channelSchema.parse(c));
  d.contents = [
    [
      "c1",
      "Operation Bean Heist",
      "Operation Bean Heist is underway 🫖\nShe has been plotting this all day. Do you think she pulls it off?\n\n#cats #funnycats #kitten\n\n🎥 FASTILY · CC BY-SA 4.0",
      8,
    ],
    [
      "c2",
      "Redmi Battery Review",
      "A little repair, a lot more battery life.\n\n#redmi #tech #review",
      35,
    ],
    [
      "c3",
      "Kitchen Essentials",
      "Useful everyday kitchen essentials.\n\n#home #kitchen",
      28,
    ],
  ].map(([id, title, caption, duration]) =>
    contentSchema.parse({
      id,
      title,
      caption,
      hashtags: captionParts(String(caption)).hashtags,
      sourceFileName: "Example — import your own media",
      mediaAssetId: "",
      status: "ready",
      duration,
      createdAt: at,
      updatedAt: at,
      version: 1,
    }),
  );
  d.tasks = d.contents.map((c, i) => ({
    id: "task" + i,
    contentId: c.id,
    channelId: d.channels[i].id,
    status: "pending",
  }));
  d.templates = [
    {
      id: "t1",
      name: "Quick review",
      text: "What worked:\nWhat could be better:\n\n#review",
    },
  ];
  return d;
}
