"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Download, Film, Play, Plus, Scissors, X } from "lucide-react";
import { contentSchema, type ContentItem } from "@content/core";
import {
  mediaPresets,
  processingSchema,
  type MediaInspection,
  type ProcessingOptions,
} from "@content/core/media-engine";
import { db, hashFile, thumbnail } from "./storage";
import { download } from "./ui";
type Job = {
  audio?: Blob;
  id: string;
  name: string;
  input: Blob;
  source?: ContentItem;
  options: ProcessingOptions;
  status: "queued" | "running" | "complete" | "failed" | "cancelled";
  progress: number;
  inspection?: MediaInspection;
  output?: Blob;
  originalUrl: string;
  outputUrl?: string;
  error?: string;
  saved?: boolean;
};
export function MediaStudio({
  contents,
  onSave,
  t,
}: {
  contents: ContentItem[];
  onSave: (
    item: ContentItem,
    assets: {
      id: string;
      blob: Blob;
      name: string;
    }[],
  ) => Promise<void>;
  t: (s: string) => string;
}) {
  const [options, setOptions] = useState<ProcessingOptions>(
    processingSchema.parse({ preset: "remux" }),
  );
  const [startText, setStartText] = useState("0"),
    [endText, setEndText] = useState("0");
  const [audio, setAudio] = useState<File | null>(null);
  const [selected, setSelected] = useState<string[]>([]),
    [jobs, setJobs] = useState<Job[]>([]),
    [error, setError] = useState(""),
    [adding, setAdding] = useState(false);
  const controller = useRef<AbortController | null>(null),
    working = useRef(false),
    urls = useRef(new Set<string>());
  const createUrl = (blob: Blob) => {
    const url = URL.createObjectURL(blob);
    urls.current.add(url);
    return url;
  };
  useEffect(
    () => () => {
      controller.current?.abort();
      for (const u of urls.current) URL.revokeObjectURL(u);
    },
    [],
  );
  useEffect(() => {
    const pending = jobs.find((j) => j.status === "queued");
    if (working.current || !pending) return;
    working.current = true;
    const c = new AbortController();
    controller.current = c;
    const change = (patch: Partial<Job>) =>
      setJobs((current) =>
        current.map((j) => (j.id === pending.id ? { ...j, ...patch } : j)),
      );
    change({ status: "running" });
    (async () => {
      try {
        const { browserMediaProcessor } = await import("./media-processor");
        const bytes = new Uint8Array(await pending.input.arrayBuffer());
        const inspection = await browserMediaProcessor.inspect(bytes, c.signal);
        change({ inspection });
        c.signal.throwIfAborted();
        const output = await browserMediaProcessor.process(
          bytes,
          pending.options,
          c.signal,
          (progress) => change({ progress }),
          pending.audio
            ? new Uint8Array(await pending.audio.arrayBuffer())
            : undefined,
        );
        const blob = new Blob([output as BlobPart], { type: "video/mp4" });
        change({
          output: blob,
          outputUrl: createUrl(blob),
          status: "complete",
          progress: 1,
        });
      } catch (e) {
        change({
          status: c.signal.aborted ? "cancelled" : "failed",
          error: c.signal.aborted
            ? t("Cancelled. Original preserved.")
            : e instanceof Error
              ? e.message
              : String(e),
        });
      } finally {
        working.current = false;
        controller.current = null;
        setJobs((current) => [...current]);
      }
    })();
  }, [jobs]);
  useEffect(() => {
    const guard = (e: BeforeUnloadEvent) => {
      if (
        jobs.some(
          (j) =>
            j.status === "running" ||
            j.status === "queued" ||
            (j.output && !j.saved),
        )
      ) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    addEventListener("beforeunload", guard);
    return () => removeEventListener("beforeunload", guard);
  }, [jobs]);
  async function enqueue(files?: FileList) {
    setError("");
    setAdding(true);
    try {
      const parsed = processingSchema.parse({
        ...options,
        start: Number(startText),
        end: Number(endText),
      });
      if (parsed.replaceAudio && (!audio || audio.size > 20 * 1024 * 1024))
        throw Error(t("Choose replacement audio up to 20 MB."));
      const inputs: {
        name: string;
        input: Blob;
        source?: ContentItem;
      }[] = [];
      if (files)
        for (const file of Array.from(files)) {
          if (!/\.mp4$/i.test(file.name))
            throw Error(t("Choose MP4 video files."));
          inputs.push({ name: file.name, input: file });
        }
      else
        for (const id of selected) {
          const source = contents.find((c) => c.id === id);
          if (!source) continue;
          const asset = await db.assets.get(source.mediaAssetId);
          if (!asset)
            throw Error(
              `${source.title}: ${t("Media is missing. Relink it in the library.")}`,
            );
          inputs.push({
            name: source.sourceFileName,
            input: asset.blob,
            source,
          });
        }
      if (!inputs.length) throw Error(t("Select at least one video."));
      if (inputs.length + jobs.length > 20)
        throw Error(
          t("Keep at most 20 jobs in this session. Clear finished jobs first."),
        );
      if (inputs.some((i) => i.input.size > 128 * 1024 * 1024))
        throw Error(
          t(
            "Browser processing supports files up to 128 MB. Use smaller clips.",
          ),
        );
      setJobs((current) => [
        ...current,
        ...inputs.map((i) => ({
          ...i,
          audio: parsed.replaceAudio ? audio! : undefined,
          id: crypto.randomUUID(),
          options: parsed,
          status: "queued" as const,
          progress: 0,
          originalUrl: createUrl(i.input),
        })),
      ]);
      setSelected([]);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setAdding(false);
    }
  }
  async function save(job: Job) {
    if (!job.output || job.saved) return;
    setError("");
    try {
      const at = new Date().toISOString(),
        id = crypto.randomUUID(),
        mediaId = crypto.randomUUID(),
        thumb = await thumbnail(job.output),
        thumbId = thumb ? crypto.randomUUID() : "";
      const name = `${job.name.replace(/\.mp4$/i, "")}-${job.options.preset}.mp4`;
      const item = contentSchema.parse({
        ...job.source,
        id,
        title: `${job.source?.title ?? job.name.replace(/\.mp4$/i, "")} (${job.options.preset})`,
        sourceFileName: name,
        assets: [], discoveryKey: "",
        mediaAssetId: mediaId,
        thumbnailId: thumbId,
        caption: job.source?.caption ?? "",
        hashtags: job.source?.hashtags ?? [],
        status: "draft",
        duration: thumb?.duration ?? 0,
        createdAt: at,
        updatedAt: at,
        hash: await hashFile(new Uint8Array(await job.output.arrayBuffer())),
        version: 1,
      });
      await onSave(item, [
        { id: mediaId, blob: job.output, name },
        ...(thumb
          ? [{ id: thumbId, blob: thumb.blob, name: "thumbnail.jpg" }]
          : []),
      ]);
      setJobs((current) =>
        current.map((j) => (j.id === job.id ? { ...j, saved: true } : j)),
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }
  const patch = (value: Partial<ProcessingOptions>) =>
    setOptions((o) => ({ ...o, ...value }));
  return (
    <div className="stack">
      <div className="studio-heading">
        <h1>{t("Media studio")}</h1>
        <p className="muted">{t("Prepare a copy, keep your original.")}</p>
      </div>
      <section className="processing-panel">
        <div>
          <h2>{t("Prepare your next cut")}</h2>
          <p className="muted">
            {t(
              "Process locally. Keep the original. Publish when you’re ready.",
            )}
          </p>
        </div>
        <div className="processing-presets">
          {mediaPresets.map((p) => (
            <button
              key={p.id}
              aria-pressed={options.preset === p.id}
              className={`preset-button ${options.preset === p.id ? "selected" : ""}`}
              onClick={() =>
                patch({
                  preset: p.id,
                  ...(p.id === "remux"
                    ? {
                        height: "original",
                        aspect: "original",
                        volume: 1,
                        replaceAudio: false,
                        sharpen: false,
                        brightness: 0,
                        contrast: 1,
                      }
                    : {}),
                })
              }
            >
              <Film size={20} aria-hidden="true" />
              <strong>{t(p.name)}</strong>
              <small>{t(p.description)}</small>
            </button>
          ))}
        </div>
        <div className="formgrid">
          <label>
            {t("Output height")}
            <select
              disabled={options.preset === "remux"}
              value={options.height}
              onChange={(e) =>
                patch({ height: e.target.value as ProcessingOptions["height"] })
              }
              name="output-height"
            >
              {["original", "1080", "720", "480"].map((v) => (
                <option key={v} value={v}>
                  {t(v === "original" ? "Original size" : `${v}p`)}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t("Aspect ratio")}
            <select
              disabled={options.preset === "remux"}
              value={options.aspect}
              onChange={(e) =>
                patch({ aspect: e.target.value as ProcessingOptions["aspect"] })
              }
              name="aspect-ratio"
            >
              <option value="original">{t("Keep original")}</option>
              <option value="portrait">9:16 · {t("Pad to fit")}</option>
              <option value="square">1:1 · {t("Pad to fit")}</option>
              <option value="landscape">16:9 · {t("Pad to fit")}</option>
            </select>
          </label>
          <label>
            {t("Start (seconds)")}
            <input
              type="number"
              min={0}
              step="0.1"
              value={startText}
              onChange={(e) => setStartText(e.target.value)}
              name="start-seconds"
            />
          </label>
          <label>
            {t("End (seconds, 0 = full length)")}
            <input
              type="number"
              min={0}
              step="0.1"
              value={endText}
              onChange={(e) => setEndText(e.target.value)}
              name="end-seconds-0-full-length"
            />
          </label>
          <label>
            {t("Volume")}
            <select
              disabled={options.preset === "remux" || options.mute}
              value={options.volume}
              onChange={(e) => patch({ volume: Number(e.target.value) })}
              name="volume"
            >
              {[0.5, 1, 1.5, 2].map((v) => (
                <option key={v} value={v}>
                  {v}×
                </option>
              ))}
            </select>
          </label>
          <label className="check-label">
            <input
              type="checkbox"
              checked={options.mute}
              onChange={(e) => patch({ mute: e.target.checked })}
              name="remove-audio"
            />
            {t("Remove audio")}
          </label>
          <label className="check-label full">
            <input
              type="checkbox"
              checked={options.cleanTechnicalMetadata}
              onChange={(e) =>
                patch({ cleanTechnicalMetadata: e.target.checked })
              }
              name="clear-editor-software-tags-experimental"
            />
            {t("Clear editor software tags (experimental)")}
          </label>
        </div>
        <details className="processing-advanced">
          <summary>{t("Audio & visual adjustments")}</summary>
          <div className="formgrid">
            <label>
              {t("Replacement audio")}
              <input
                type="file"
                accept="audio/mpeg,audio/mp4,audio/wav,.mp3,.m4a,.wav"
                disabled={options.preset === "remux"}
                onChange={(e) => {
                  setAudio(e.target.files?.[0] ?? null);
                  patch({
                    replaceAudio: Boolean(e.target.files?.length),
                    mute: false,
                  });
                }}
                name="replacement-audio"
              />
              <small>{audio?.name ?? t("Optional. Up to 20 MB.")}</small>
            </label>
            <label className="check-label">
              <input
                type="checkbox"
                disabled={options.preset === "remux" || !audio}
                checked={options.replaceAudio}
                onChange={(e) =>
                  patch({ replaceAudio: e.target.checked, mute: false })
                }
                name="use-replacement-audio"
              />
              {t("Use replacement audio")}
            </label>
            <label>
              {t("Brightness")}
              <input
                type="range"
                min="-0.3"
                max="0.3"
                step="0.05"
                disabled={options.preset === "remux"}
                value={options.brightness}
                onChange={(e) => patch({ brightness: Number(e.target.value) })}
                name="brightness"
              />
            </label>
            <label>
              {t("Contrast")}
              <input
                type="range"
                min="0.5"
                max="1.5"
                step="0.1"
                disabled={options.preset === "remux"}
                value={options.contrast}
                onChange={(e) => patch({ contrast: Number(e.target.value) })}
                name="contrast"
              />
            </label>
            <label className="check-label">
              <input
                type="checkbox"
                disabled={options.preset === "remux"}
                checked={options.sharpen}
                onChange={(e) => patch({ sharpen: e.target.checked })}
                name="gentle-sharpening"
              />
              {t("Gentle sharpening")}
            </label>
          </div>
        </details>
        <p className="muted">
          <small>
            {t(
              "Remux trimming follows keyframes. Encoding gives precise cuts. Copyright, attribution and disclosures are retained. Editor tags may be regenerated; TikTok labels are not guaranteed to change.",
            )}
          </small>
        </p>
        <label>
          {t("Library videos")}
          <select
            multiple
            size={Math.min(5, Math.max(2, contents.length))}
            aria-label={t("Library videos")}
            value={selected}
            onChange={(e) =>
              setSelected(Array.from(e.target.selectedOptions, (o) => o.value))
            }
            name="library-videos"
          >
            {contents
              .filter((c) => /\.mp4$/i.test(c.sourceFileName))
              .map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
          </select>
        </label>
        <div className="row wrap">
          <button
            className="primary"
            disabled={adding}
            onClick={() => enqueue()}
          >
            <Plus size={17} aria-hidden="true" />
            {t("Add to processing queue")}
          </button>
          <label className="file-action">
            {t("Or choose MP4 files")}
            <input
              type="file"
              accept="video/mp4,.mp4"
              multiple
              disabled={adding}
              onChange={(e) => {
                if (e.target.files) enqueue(e.target.files);
                e.target.value = "";
              }}
              name="or-choose-mp4-files"
            />
          </label>
        </div>
        <small className="muted">
          {t(
            "Up to 128 MB per file. Jobs run one at a time. Keep this tab open; downloaded outputs and saved copies survive closing it.",
          )}
        </small>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
      </section>
      <section className="processing-panel" aria-label={t("Processing queue")}>
        <div className="row between wrap">
          <h2>{t("Processing queue")}</h2>
          <button
            onClick={() =>
              setJobs((current) =>
                current.filter((j) => {
                  if (["queued", "running"].includes(j.status)) return true;
                  for (const u of [j.originalUrl, j.outputUrl])
                    if (u) {
                      URL.revokeObjectURL(u);
                      urls.current.delete(u);
                    }
                  return false;
                }),
              )
            }
          >
            {t("Clear finished")}
          </button>
        </div>
        {!jobs.length && (
          <div className="empty">
            <Scissors size={28} aria-hidden="true" />
            <h3>{t("A fresh processing queue")}</h3>
            <p>
              {t(
                "Choose a preset and add videos above. Originals always stay in your library.",
              )}
            </p>
          </div>
        )}
        {jobs.map((j) => (
          <article className="job-row" key={j.id}>
            <div className="row between wrap">
              <div className="grow">
                <h3>{j.name}</h3>
                <small>
                  {t(j.status)} ·{" "}
                  {t(mediaPresets.find((p) => p.id === j.options.preset)!.name)}
                </small>
              </div>
              {["queued", "running"].includes(j.status) && (
                <button
                  onClick={() => {
                    if (j.status === "running") controller.current?.abort();
                    else
                      setJobs((current) =>
                        current.map((v) =>
                          v.id === j.id ? { ...v, status: "cancelled" } : v,
                        ),
                      );
                  }}
                >
                  <X size={16} aria-hidden="true" />
                  {t("Cancel")}
                </button>
              )}
            </div>
            {j.status === "running" && (
              <>
                <progress
                  max={1}
                  value={j.progress}
                  aria-label={`${t("Processing")} ${j.name}`}
                />
                <p role="status" className="muted">
                  {t(
                    j.inspection
                      ? "Processing video…"
                      : "Loading local engine and inspecting video…",
                  )}
                </p>
              </>
            )}
            {j.error && (
              <p className={j.status === "failed" ? "error" : "muted"}>
                {j.error}
              </p>
            )}
            {j.inspection && <Inspection value={j.inspection} t={t} />}
            {j.output && (
              <>
                <div className="preview-pair">
                  <div>
                    <small>{t("Original")}</small>
                    <video
                      controls
                      preload="metadata"
                      playsInline
                      src={j.originalUrl}
                    />
                  </div>
                  <div>
                    <small>
                      {t("Processed")} · {(j.output.size / 1048576).toFixed(1)}{" "}
                      MB
                    </small>
                    <video
                      controls
                      preload="metadata"
                      playsInline
                      src={j.outputUrl}
                    />
                  </div>
                </div>
                <div className="row wrap">
                  <button
                    onClick={() =>
                      download(
                        `${j.name.replace(/\.mp4$/i, "")}-${j.options.preset}.mp4`,
                        j.output!,
                      )
                    }
                  >
                    <Download size={16} aria-hidden="true" />
                    {t("Download MP4")}
                  </button>
                  <button
                    className="primary"
                    disabled={j.saved}
                    onClick={() => save(j)}
                  >
                    <Check size={16} aria-hidden="true" />
                    {t(j.saved ? "Saved to library" : "Save copy to library")}
                  </button>
                </div>
              </>
            )}
          </article>
        ))}
      </section>
    </div>
  );
}
export function Inspection({
  value: v,
  t,
}: {
  value: MediaInspection;
  t: (s: string) => string;
}) {
  return (
    <div className="metadata-grid">
      {[
        ["Resolution", `${v.width} × ${v.height}`],
        ["Video codec", v.videoCodec],
        ["Duration", `${v.duration.toFixed(1)} s`],
        ["File size", `${(v.size / 1048576).toFixed(2)} MB`],
        ["Frame rate", v.frameRate],
        [
          "Audio",
          `${v.audioCodec}${v.audioChannels ? ` · ${v.audioChannels} ch · ${v.sampleRate} Hz` : ""}`,
        ],
        ["Bitrate", `${Math.round(v.bitrate / 1000)} kb/s`],
        ["Container", v.format],
      ].map(([k, v]) => (
        <div key={k}>
          <small>{t(k!)}</small>
          {v}
        </div>
      ))}
    </div>
  );
}
