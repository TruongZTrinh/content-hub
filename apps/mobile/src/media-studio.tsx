import { useEffect, useRef, useState } from "react";
import { Alert, Text, View } from "react-native";
import { File } from "expo-file-system";
import * as Crypto from "expo-crypto";
import * as VideoThumbnails from "expo-video-thumbnails";
import { contentSchema, type ContentItem } from "@content/core";
import {
  processingSchema,
  mediaPresets,
  type ProcessingOptions,
  type MediaInspection,
} from "@content/core/media-engine";
import {
  nativeMediaAvailable,
  inspectNative,
  processNative,
} from "./media-engine";
import { Btn, Card, Chips, Field, Heading, Sheet, type Palette } from "./ui";
type Job = {
  id: string;
  source: ContentItem;
  options: ProcessingOptions;
  state: "queued" | "running" | "complete" | "cancelled" | "failed";
  progress: number;
  output?: string;
  error?: string;
  saved?: boolean;
  inspection?: MediaInspection;
};
export function NativeMediaStudio({
  contents,
  onSave,
  onClose,
  p,
}: {
  contents: ContentItem[];
  onSave: (content: ContentItem) => Promise<void>;
  onClose: () => void;
  p: Palette;
}) {
  const [startText, setStartText] = useState("0"),
    [endText, setEndText] = useState("0");
  const [options, setOptions] = useState<ProcessingOptions>(
      processingSchema.parse({ preset: "remux" }),
    ),
    [selected, setSelected] = useState(""),
    [jobs, setJobs] = useState<Job[]>([]),
    [error, setError] = useState("");
  const active = useRef(false),
    controller = useRef<AbortController | null>(null),
    discarded = useRef(new Set<string>());
  useEffect(
    () => () => {
      controller.current?.abort();
      for (const uri of discarded.current) {
        try {
          const file = new File(uri);
          if (file.exists) file.delete();
        } catch {}
      }
    },
    [],
  );
  useEffect(() => {
    const job = jobs.find((j) => j.state === "queued");
    if (!job || active.current) return;
    active.current = true;
    const c = new AbortController();
    controller.current = c;
    const change = (patch: Partial<Job>) =>
      setJobs((rows) =>
        rows.map((j) => (j.id === job.id ? { ...j, ...patch } : j)),
      );
    change({ state: "running" });
    (async () => {
      try {
        const inspection = await inspectNative(job.source.mediaAssetId);
        change({ inspection });
        const output = await processNative(
          job.source.mediaAssetId,
          job.options,
          c.signal,
          (progress) => change({ progress }),
        );
        discarded.current.add(output);
        change({ output, progress: 1, state: "complete" });
      } catch (e) {
        change({
          state: c.signal.aborted ? "cancelled" : "failed",
          error: e instanceof Error ? e.message : String(e),
        });
      } finally {
        active.current = false;
        controller.current = null;
        setJobs((rows) => [...rows]);
      }
    })();
  }, [jobs]);
  const close = () => {
    if (
      jobs.some(
        (j) =>
          ["queued", "running"].includes(j.state) || (j.output && !j.saved),
      )
    )
      Alert.alert(
        p.t("Close media studio?"),
        p.t(
          "Unfinished jobs will stop and unsaved outputs will be removed. Originals are preserved.",
        ),
        [
          { text: p.t("Keep working"), style: "cancel" },
          { text: p.t("Close"), onPress: onClose },
        ],
      );
    else onClose();
  };
  async function save(job: Job) {
    if (!job.output || job.saved) return;
    try {
      const at = new Date().toISOString();
      const content = contentSchema.parse({
        ...job.source,
        id: Crypto.randomUUID(),
        title: `${job.source.title} (${job.options.preset})`,
        sourceFileName: `${job.source.title}-${job.options.preset}.mp4`,
        assets: [], discoveryKey: "",
        mediaAssetId: job.output,
        thumbnailId: "",
        hash: "",
        status: "draft",
        createdAt: at,
        updatedAt: at,
        version: 1,
        fileSize: new File(job.output).size,
        duration: job.options.end
          ? job.options.end - job.options.start
          : Math.max(0, job.source.duration - job.options.start),
      });
      await onSave(content);
      discarded.current.delete(job.output);
      setJobs((rows) =>
        rows.map((j) => (j.id === job.id ? { ...j, saved: true } : j)),
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }
  return (
    <Sheet p={p} title="Media studio" onClose={close}>
      <Text style={{ color: p.muted }}>
        {p.t(
          "Create a processed copy. Your imported original stays untouched.",
        )}
      </Text>
      {!nativeMediaAvailable && (
        <Text accessibilityRole="alert" style={{ color: p.danger }}>
          {p.t(
            "Video processing requires the updated Android development build. iOS processing is not available.",
          )}
        </Text>
      )}
      <Chips
        p={p}
        items={mediaPresets.map((v) => ({ id: v.id, label: v.name }))}
        value={options.preset}
        onChange={(preset) =>
          setOptions(
            processingSchema.parse({ ...options, preset, height: "original" }),
          )
        }
      />
      <Text style={{ color: p.muted }}>
        {p.t(mediaPresets.find((v) => v.id === options.preset)!.description)}
      </Text>
      {options.preset !== "remux" && (
        <Chips
          p={p}
          items={[
            { id: "original", label: "Default" },
            { id: "1080", label: "1080p" },
            { id: "720", label: "720p" },
            { id: "480", label: "480p" },
          ]}
          value={options.height}
          onChange={(height) =>
            setOptions({
              ...options,
              height: height as ProcessingOptions["height"],
            })
          }
        />
      )}
      <Field
        p={p}
        label="Start (seconds)"
        keyboardType="decimal-pad"
        value={startText}
        onChangeText={setStartText}
      />
      <Field
        p={p}
        label="End (seconds, 0 = full length)"
        keyboardType="decimal-pad"
        value={endText}
        onChangeText={setEndText}
      />
      <Chips
        p={p}
        items={[
          { id: "keep", label: "Keep audio" },
          { id: "mute", label: "Remove audio" },
        ]}
        value={options.mute ? "mute" : "keep"}
        onChange={(v) => setOptions({ ...options, mute: v === "mute" })}
      />
      <Heading p={p}>Choose a video</Heading>
      <Chips
        p={p}
        items={contents
          .filter((c) => c.sourceFileName.toLowerCase().endsWith(".mp4"))
          .map((c) => ({ id: c.id, label: c.title }))}
        value={selected}
        onChange={setSelected}
      />
      <Btn
        p={p}
        primary
        disabled={!nativeMediaAvailable || !selected || jobs.length >= 20}
        onPress={() => {
          const source = contents.find((c) => c.id === selected);
          if (!source) return;
          const parsed = processingSchema.safeParse({
            ...options,
            start: Number(startText),
            end: Number(endText),
          });
          if (!parsed.success) {
            setError(parsed.error.issues[0].message);
            return;
          }
          setJobs((rows) => [
            ...rows,
            {
              id: Crypto.randomUUID(),
              source,
              options: parsed.data,
              state: "queued",
              progress: 0,
            },
          ]);
          setSelected("");
        }}
      >
        Add to processing queue
      </Btn>
      {error && (
        <Text accessibilityRole="alert" style={{ color: p.danger }}>
          {error}
        </Text>
      )}
      <Heading p={p}>Processing queue</Heading>
      {!jobs.length && (
        <Text style={{ color: p.muted }}>
          {p.t("Choose a video and an export preset to begin.")}
        </Text>
      )}
      {jobs.map((job) => (
        <Card p={p} key={job.id}>
          <Heading p={p}>{job.source.title}</Heading>
          <Text accessibilityLiveRegion="polite" style={{ color: p.muted }}>
            {p.t(job.state)}
            {job.state === "running"
              ? ` · ${Math.round(job.progress * 100)}%`
              : ""}
          </Text>
          {job.inspection && (
            <Text style={{ color: p.muted }}>
              {job.inspection.width} × {job.inspection.height} ·{" "}
              {job.inspection.videoCodec} · {job.inspection.audioCodec}
            </Text>
          )}
          {job.error && <Text style={{ color: p.danger }}>{job.error}</Text>}
          {["queued", "running"].includes(job.state) && (
            <Btn
              p={p}
              onPress={() => {
                if (job.state === "running") controller.current?.abort();
                else
                  setJobs((rows) =>
                    rows.map((j) =>
                      j.id === job.id ? { ...j, state: "cancelled" } : j,
                    ),
                  );
              }}
            >
              Cancel
            </Btn>
          )}
          {job.output && (
            <Btn
              p={p}
              primary
              disabled={job.saved}
              onPress={() => void save(job)}
            >
              {job.saved ? "Saved to library" : "Save copy to library"}
            </Btn>
          )}
        </Card>
      ))}
      <Text style={{ color: p.muted }}>
        {p.t(
          "Keep the app open while processing. Use the web studio for volume, aspect-ratio and metadata adjustments. Remux does not guarantee removal of platform editor labels.",
        )}
      </Text>
    </Sheet>
  );
}
