import type { FFmpeg } from "@ffmpeg/ffmpeg";
import {
  assertMediaBudget,
  ffmpegArguments,
  type MediaInspection,
  type MediaProcessor,
} from "@content/core/media-engine";

/** One disposable worker per operation bounds memory and gives cancellation a hard stop. */
async function usingEngine<T>(
  input: Uint8Array,
  signal: AbortSignal,
  run: (engine: FFmpeg) => Promise<T>,
) {
  assertMediaBudget(input.byteLength);
  signal.throwIfAborted();
  const clientURL = `${location.origin}/ffmpeg/client/index.js`;
  const { FFmpeg: Engine } = (await import(
    /* webpackIgnore: true */ /* turbopackIgnore: true */ clientURL
  )) as typeof import("@ffmpeg/ffmpeg");
  const engine = new Engine();
  const cancel = () => engine.terminate();
  signal.addEventListener("abort", cancel, { once: true });
  const timeout = setTimeout(cancel, 10 * 60 * 1000);
  try {
    await engine.load({
      coreURL: `${location.origin}/ffmpeg/ffmpeg-core.js`,
      wasmURL: `${location.origin}/ffmpeg/ffmpeg-core.wasm`,
    });
    signal.throwIfAborted();
    await engine.writeFile("input.mp4", input.slice());
    return await run(engine);
  } finally {
    clearTimeout(timeout);
    signal.removeEventListener("abort", cancel);
    engine.terminate();
  }
}
export const browserMediaProcessor: MediaProcessor = {
  inspect(input, signal) {
    return usingEngine(input, signal, async (engine) => {
      const diagnostic: string[] = [];
      engine.on("log", ({ message }) => {
        diagnostic.push(message);
        if (diagnostic.length > 6) diagnostic.shift();
      });
      const exit = await engine.ffprobe([
        "-v",
        "error",
        "-show_format",
        "-show_streams",
        "-of",
        "json",
        "-o",
        "probe.json",
        "input.mp4",
      ]);
      // core 0.12.10 leaves ret at -1 after successful ffprobe. Validate the
      // resulting JSON/streams instead of treating that sentinel as failure.
      if (exit !== 0 && exit !== -1)
        throw Error(
          `This video could not be inspected. ${diagnostic.slice(-2).join(" ")}`,
        );
      const raw = await engine.readFile("probe.json", "utf8");
      const p = JSON.parse(String(raw)) as {
        format?: {
          duration?: string;
          size?: string;
          format_name?: string;
          bit_rate?: string;
          tags?: Record<string, string>;
        };
        streams?: {
          codec_type?: string;
          codec_name?: string;
          width?: number;
          height?: number;
          avg_frame_rate?: string;
          channels?: number;
          sample_rate?: string;
        }[];
      };
      const v = p.streams?.find((s) => s.codec_type === "video"),
        a = p.streams?.find((s) => s.codec_type === "audio");
      if (
        !v ||
        !Number.isFinite(Number(p.format?.duration)) ||
        Number(p.format?.duration) <= 0
      )
        throw Error("No readable video stream was found. Use a valid MP4.");
      return {
        duration: Number(p.format?.duration ?? 0),
        size: Number(p.format?.size ?? input.length),
        format: p.format?.format_name ?? "Unknown",
        width: v?.width ?? 0,
        height: v?.height ?? 0,
        videoCodec: v?.codec_name ?? "Unknown",
        audioCodec: a?.codec_name ?? "None",
        frameRate: v?.avg_frame_rate ?? "Unknown",
        bitrate: Number(p.format?.bit_rate ?? 0),
        audioChannels: a?.channels ?? 0,
        sampleRate: Number(a?.sample_rate ?? 0),
        tags: p.format?.tags ?? {},
      } satisfies MediaInspection;
    });
  },
  process(input, options, signal, progress, audio) {
    return usingEngine(input, signal, async (engine) => {
      // Preserve signed provenance by declining transformations rather than
      // implying that FFmpeg can carry a signature through an edit.
      for (let offset = 0; offset < input.length; offset += 1048576) {
        signal.throwIfAborted();
        const chunk = new TextDecoder("latin1").decode(
          input.subarray(Math.max(0, offset - 16), offset + 1048576),
        );
        if (/c2pa|jumb|contentauth/i.test(chunk))
          throw Error(
            "This file may contain signed provenance. Keep the original and use a tool that preserves its credentials.",
          );
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
      if (options.replaceAudio) {
        if (!audio || audio.length > 20 * 1024 * 1024)
          throw Error("Choose replacement audio up to 20 MB.");
        await engine.writeFile("audio", audio.slice());
      }
      engine.on("progress", (p) =>
        progress(Math.max(0, Math.min(0.99, p.progress))),
      );
      const exit = await engine.exec(ffmpegArguments(options));
      if (exit !== 0)
        throw Error(
          "Processing failed. Try Compatible MP4 or a smaller video. Your original is unchanged.",
        );
      const bytes = await engine.readFile("output.mp4");
      if (typeof bytes === "string" || !bytes.length)
        throw Error("No valid output was produced.");
      progress(1);
      return bytes;
    });
  },
};
