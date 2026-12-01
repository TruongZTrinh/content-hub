import { z } from "zod";

export const processingSchema = z
  .object({
    preset: z.enum(["remux", "compatible", "compact"]),
    height: z.enum(["original", "1080", "720", "480"]).default("original"),
    aspect: z
      .enum(["original", "portrait", "square", "landscape"])
      .default("original"),
    start: z.number().finite().min(0).max(86400).default(0),
    end: z.number().finite().min(0).max(86400).default(0),
    volume: z.number().finite().min(0).max(2).default(1),
    mute: z.boolean().default(false),
    cleanTechnicalMetadata: z.boolean().default(false),
    replaceAudio: z.boolean().default(false),
    sharpen: z.boolean().default(false),
    brightness: z.number().min(-0.3).max(0.3).default(0),
    contrast: z.number().min(0.5).max(1.5).default(1),
  })
  .superRefine((o, ctx) => {
    if (
      o.preset === "remux" &&
      (o.replaceAudio || o.sharpen || o.brightness !== 0 || o.contrast !== 1)
    )
      ctx.addIssue({
        code: "custom",
        message:
          "Choose an encoding preset for audio replacement or visual adjustments.",
      });
    if (o.replaceAudio && o.mute)
      ctx.addIssue({
        code: "custom",
        message: "Choose replacement audio or Remove audio, not both.",
      });
    if (o.end && o.end <= o.start)
      ctx.addIssue({
        code: "custom",
        path: ["end"],
        message: "End must follow the start.",
      });
    if (
      o.preset === "remux" &&
      (o.height !== "original" || o.aspect !== "original" || o.volume !== 1)
    )
      ctx.addIssue({
        code: "custom",
        message:
          "Choose an encoding preset to resize, change aspect ratio or adjust volume.",
      });
  });
export type ProcessingOptions = z.infer<typeof processingSchema>;
export const mediaPresets = [
  {
    id: "remux",
    name: "Original quality",
    description: "Fast MP4 remux. No re-encoding.",
  },
  {
    id: "compatible",
    name: "Compatible MP4",
    description: "H.264 + AAC for broad playback.",
  },
  {
    id: "compact",
    name: "Smaller file",
    description: "H.264 with stronger compression.",
  },
] as const;
export type MediaInspection = {
  duration: number;
  width: number;
  height: number;
  size: number;
  format: string;
  videoCodec: string;
  audioCodec: string;
  frameRate: string;
  bitrate: number;
  audioChannels: number;
  sampleRate: number;
  tags: Record<string, string>;
};
export interface MediaProcessor {
  inspect(input: Uint8Array, signal: AbortSignal): Promise<MediaInspection>;
  process(
    input: Uint8Array,
    options: ProcessingOptions,
    signal: AbortSignal,
    progress: (value: number) => void,
    audio?: Uint8Array,
  ): Promise<Uint8Array>;
}
/** Safe argument array: no shell, user-provided paths, URLs or arbitrary filters. */
export function ffmpegArguments(input: ProcessingOptions): string[] {
  const o = processingSchema.parse(input);
  const a = ["-i", "input.mp4"];
  if (o.replaceAudio) a.push("-i", "audio");
  if (o.start) a.push("-ss", String(o.start));
  if (o.end) a.push("-t", String(o.end - o.start));
  a.push(
    "-map",
    "0:v:0",
    "-map",
    o.replaceAudio ? "1:a:0" : "0:a?",
    "-map",
    "0:s?",
  );
  if (o.preset === "remux") a.push("-c", "copy");
  else {
    const filters: string[] = [];
    if (o.aspect !== "original") {
      const h = o.height === "original" ? 1080 : Number(o.height);
      const ratio =
        o.aspect === "portrait" ? 9 / 16 : o.aspect === "square" ? 1 : 16 / 9;
      const w = Math.round((h * ratio) / 2) * 2;
      filters.push(
        `scale=${w}:${h}:force_original_aspect_ratio=decrease:force_divisible_by=2`,
        `pad=${w}:${h}:(ow-iw)/2:(oh-ih)/2`,
      );
    } else if (o.height !== "original")
      filters.push(`scale=-2:'min(ih,${o.height})'`);
    // H.264 yuv420p requires even dimensions even for odd-sized input.
    else filters.push("scale=trunc(iw/2)*2:trunc(ih/2)*2");
    if (o.sharpen) filters.push("unsharp=5:5:0.5:5:5:0");
    if (o.brightness !== 0 || o.contrast !== 1)
      filters.push(`eq=brightness=${o.brightness}:contrast=${o.contrast}`);
    a.push(
      "-vf",
      filters.join(","),
      "-c:v",
      "libx264",
      "-preset",
      "veryfast",
      "-crf",
      o.preset === "compact" ? "28" : "21",
      "-pix_fmt",
      "yuv420p",
      "-c:a",
      "aac",
      "-b:a",
      "128k",
    );
    const audioFilters = [
      o.replaceAudio ? "apad" : "",
      o.volume !== 1 ? `volume=${o.volume}` : "",
    ].filter(Boolean);
    if (!o.mute && audioFilters.length) a.push("-af", audioFilters.join(","));
    if (o.replaceAudio) a.push("-shortest");
  }
  if (o.mute) a.push("-an");
  a.push("-c:s", "copy", "-map_metadata", "0");
  // Preserve rights, attribution and provenance. Never use blanket map_metadata -1.
  if (o.cleanTechnicalMetadata)
    a.push(
      "-metadata",
      "software=",
      "-metadata",
      "encoder=",
      "-metadata:s:v:0",
      "encoder=",
    );
  a.push("-movflags", "+faststart+use_metadata_tags", "output.mp4");
  return a;
}
export function assertMediaBudget(size: number) {
  if (!Number.isFinite(size) || size <= 0 || size > 128 * 1024 * 1024)
    throw Error(
      "Processing supports videos up to 128 MB. Original files are preserved.",
    );
}
