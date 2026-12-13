import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { File } from "expo-file-system";
import * as Crypto from "expo-crypto";
import { contentSchema, type ContentItem } from "@content/core";
import {
  processingSchema,
  type ProcessingOptions,
  type MediaInspection,
} from "@content/core/media-engine";
import {
  nativeMediaAvailable,
  inspectNative,
  processNative,
} from "./media-engine";
import { Btn, Chips, Field, type Palette } from "./ui";
import { studioStyles } from "./studio-styles";
import { VideoPreview } from "./video-preview";
import { isManagedMedia } from "./managed-media";
import {
  canOpenVideo,
  canSaveVideo,
  openVideoFile,
  saveVideoFile,
  exportedVideoName,
} from "./media-actions";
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
  outputSize?: number;
};
export function NativeMediaStudio({
  contents,
  onSave,
  onClose,
  onImport,
  p,
}: {
  contents: ContentItem[];
  onSave: (content: ContentItem) => Promise<void>;
  onClose: () => void;
  onImport: () => void;
  p: Palette;
}) {
  const videos = contents.filter((content) =>
    content.sourceFileName.toLowerCase().endsWith(".mp4"),
  );
  const [startText, setStartText] = useState("0"),
    [endText, setEndText] = useState("");
  const [showEdits, setShowEdits] = useState(false);
  const [showVideos, setShowVideos] = useState(false);
  const scroll = useRef<ScrollView>(null);
  const s = studioStyles(p);
  const [saving, setSaving] = useState("");
  const savingJob = useRef("");
  const fileActionBusy = useRef(false);
  const [fileAction, setFileAction] = useState("");
  const [fileNotice, setFileNotice] = useState("");
  const [options, setOptions] = useState<ProcessingOptions>(
      processingSchema.parse({ preset: "remux" }),
    ),
    [selected, setSelected] = useState(videos.length === 1 ? videos[0].id : ""),
    [jobs, setJobs] = useState<Job[]>([]),
    [error, setError] = useState("");
  const active = useRef(false),
    controller = useRef<AbortController | null>(null),
    discarded = useRef(new Set<string>());
  const [previewOutput, setPreviewOutput] = useState("");
  const source = videos.find((content) => content.id === selected);
  const goals = [
    {
      id: "compact",
      title: "Make file smaller",
      icon: "contract-outline",
    },
    {
      id: "compatible",
      title: "Convert to MP4",
      icon: "videocam-outline",
    },
    {
      id: "remux",
      title: "Keep original quality",
      icon: "sparkles-outline",
    },
  ] as const;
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
        if (
          inspection.duration > 0 &&
          (job.options.start >= inspection.duration ||
            job.options.end > inspection.duration)
        )
          throw Error(p.t("Choose trim times within the video duration."));
        change({ inspection });
        const output = await processNative(
          job.source.mediaAssetId,
          job.options,
          c.signal,
          (progress) => change({ progress }),
        );
        discarded.current.add(output);
        change({
          output,
          outputSize: new File(output).size,
          progress: 1,
          state: "complete",
        });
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
  const close = (after = onClose) => {
    if (savingJob.current || fileActionBusy.current) return;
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
          { text: p.t("Close"), onPress: after },
        ],
      );
    else after();
  };
  async function save(job: Job) {
    if (!job.output || job.saved || savingJob.current) return;
    savingJob.current = job.id;
    setSaving(job.id);
    try {
      const at = new Date().toISOString();
      const content = contentSchema.parse({
        ...job.source,
        id: Crypto.randomUUID(),
        title: `${job.source.title} (${job.options.preset})`,
        sourceFileName: exportedVideoName(
          `${job.source.title}-${job.options.preset}`,
        ),
        assets: [],
        discoveryKey: "",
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
    } finally {
      savingJob.current = "";
      setSaving("");
    }
  }
  async function fileActions(
    uri: string,
    title: string,
    action: "open" | "save",
  ) {
    if (fileActionBusy.current) return;
    fileActionBusy.current = true;
    setFileAction(uri);
    setFileNotice("");
    setError("");
    try {
      if (action === "open") await openVideoFile(uri);
      else if (await saveVideoFile(uri, title))
        setFileNotice(p.t("Saved to device"));
    } catch (e) {
      setError(p.t(e instanceof Error ? e.message : "Please try again."));
    } finally {
      fileActionBusy.current = false;
      setFileAction("");
    }
  }
  function fileMenu(uri: string, title: string) {
    Alert.alert(p.t("Video file"), title, [
      {
        text: p.t(canOpenVideo() ? "Open with…" : "Share video"),
        onPress: () => void fileActions(uri, title, "open"),
      },
      ...(canSaveVideo()
        ? [
            {
              text: p.t("Save to device…"),
              onPress: () => void fileActions(uri, title, "save"),
            },
          ]
        : []),
      { text: p.t("Cancel"), style: "cancel" },
    ]);
  }
  const previewJob = jobs.find((job) => job.id === previewOutput && job.output);
  const pendingSave = [...jobs]
    .reverse()
    .find((job) => job.source.id === selected && job.output && !job.saved);
  const processing = jobs.some(
    (job) =>
      job.source.id === selected &&
      (job.state === "running" || job.state === "queued"),
  );
  const ready =
    nativeMediaAvailable && Boolean(source) && jobs.length < 20 && !processing;
  const success = p.bg === "#111923" ? "#8BDDB9" : "#187451";
  const labels = { remux: "Original", compatible: "MP4", compact: "Smaller" };
  const enqueue = () => {
    if (!source || !ready) return;
    setError("");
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
    setShowEdits(false);
  };
  return (
    <Modal onRequestClose={() => close()} animationType="none">
      <SafeAreaView style={s.safe}>
        <KeyboardAvoidingView
          style={s.fill}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <View style={s.header}>
            <View style={s.mark}>
              <Ionicons name="film-outline" size={20} color={p.accent} />
            </View>
            <Text accessibilityRole="header" style={s.title}>
              {p.t("Media studio")}
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={p.t("Close")}
              onPress={() => close()}
              disabled={!!saving}
              style={({ pressed }) => [s.iconButton, pressed && s.pressed]}
            >
              <Ionicons name="close" size={23} color={p.text} />
            </Pressable>
          </View>
          <ScrollView
            ref={scroll}
            style={{ backgroundColor: p.bg }}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={s.content}
          >
            {!nativeMediaAvailable && (
              <Text accessibilityRole="alert" style={s.error}>
                {p.t(
                  "Video processing requires the updated Android development build. iOS processing is not available.",
                )}
              </Text>
            )}
            {!videos.length ? (
              <View style={s.empty}>
                <Ionicons name="videocam-outline" size={34} color={p.accent} />
                <Text style={s.section}>
                  {p.t("Your library has no MP4 videos yet")}
                </Text>
                <Btn primary p={p} onPress={() => close(onImport)}>
                  Import content
                </Btn>
              </View>
            ) : (
              <>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={p.t("Choose a video")}
                  accessibilityState={{ expanded: showVideos }}
                  onPress={() => setShowVideos(!showVideos)}
                  style={s.sourceRow}
                >
                  <Ionicons
                    name="videocam-outline"
                    color={p.accent}
                    size={19}
                  />
                  <Text style={[s.name, s.fill]} numberOfLines={1}>
                    {source?.title ?? p.t("Choose a video")}
                  </Text>
                  <Ionicons
                    name={showVideos ? "chevron-up" : "chevron-down"}
                    color={p.muted}
                    size={17}
                  />
                </Pressable>
                {(showVideos || !source) && (
                  <View style={s.videoList}>
                    {videos.map((video) => (
                      <Pressable
                        key={video.id}
                        accessibilityRole="radio"
                        accessibilityLabel={video.title}
                        accessibilityState={{ checked: selected === video.id }}
                        onPress={() => {
                          setSelected(video.id);
                          setPreviewOutput("");
                          setShowVideos(false);
                          setError("");
                        }}
                        style={[
                          s.videoOption,
                          selected === video.id && s.chosen,
                        ]}
                      >
                        {isManagedMedia(video.thumbnailId) ? (
                          <Image
                            source={{ uri: video.thumbnailId }}
                            resizeMode="cover"
                            style={s.thumb}
                            accessible={false}
                          />
                        ) : (
                          <View style={s.thumb}>
                            <Ionicons
                              name="film-outline"
                              size={20}
                              color={p.accent}
                            />
                          </View>
                        )}
                        <Text style={[s.name, s.fill]} numberOfLines={2}>
                          {video.title}
                        </Text>
                        <Ionicons
                          name={
                            selected === video.id
                              ? "checkmark-circle"
                              : "ellipse-outline"
                          }
                          color={selected === video.id ? p.accent : p.muted}
                          size={20}
                        />
                      </Pressable>
                    ))}
                  </View>
                )}
              </>
            )}
            {(previewJob?.output || source) && (
              <View style={{ gap: 4 }}>
                <VideoPreview
                  key={previewJob?.output ?? source!.mediaAssetId}
                  uri={previewJob?.output ?? source!.mediaAssetId}
                  p={p}
                />
                {previewJob && (
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => setPreviewOutput("")}
                    style={s.textAction}
                  >
                    <Ionicons name="arrow-back" size={15} color={p.accent} />
                    <Text style={s.link}>{p.t("Back to original")}</Text>
                  </Pressable>
                )}
              </View>
            )}
            {source && (
              <View style={s.settings}>
                <View style={s.between}>
                  <Text style={s.section}>{p.t("Output")}</Text>
                  <Text style={s.subtle}>
                    {options.height === "original"
                      ? p.t("Source size")
                      : options.height + "p"}
                  </Text>
                </View>
                <View style={s.segmentTrack}>
                  {goals.map((goal) => (
                    <Pressable
                      key={goal.id}
                      accessibilityRole="radio"
                      accessibilityLabel={p.t(goal.title)}
                      accessibilityState={{
                        checked: options.preset === goal.id,
                      }}
                      onPress={() => {
                        setOptions(
                          processingSchema.parse({
                            ...options,
                            preset: goal.id,
                            height: "original",
                          }),
                        );
                        setError("");
                      }}
                      style={({ pressed }) => [
                        s.segment,
                        options.preset === goal.id && s.segmentSelected,
                        pressed && s.pressed,
                      ]}
                    >
                      <Ionicons
                        name={goal.icon}
                        size={19}
                        color={
                          options.preset === goal.id ? p.onAccent : p.muted
                        }
                      />
                      <Text
                        style={[
                          s.segmentText,
                          options.preset === goal.id && { color: p.onAccent },
                        ]}
                      >
                        {p.t(labels[goal.id])}
                      </Text>
                    </Pressable>
                  ))}
                </View>
                <View style={s.editToolbar}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={p.t("Trim & resolution")}
                    accessibilityState={{ expanded: showEdits }}
                    onPress={() => setShowEdits(!showEdits)}
                    style={({ pressed }) => [s.tool, pressed && s.pressed]}
                  >
                    <Ionicons name="cut-outline" size={18} color={p.accent} />
                    <Text style={s.toolText}>{p.t("Trim & resolution")}</Text>
                    <Ionicons
                      name={showEdits ? "chevron-up" : "chevron-down"}
                      size={13}
                      color={p.muted}
                    />
                  </Pressable>
                  <Pressable
                    accessibilityRole="switch"
                    accessibilityLabel={p.t("Keep audio")}
                    accessibilityState={{ checked: !options.mute }}
                    onPress={() =>
                      setOptions({ ...options, mute: !options.mute })
                    }
                    style={({ pressed }) => [s.tool, pressed && s.pressed]}
                  >
                    <Ionicons
                      name={
                        options.mute
                          ? "volume-mute-outline"
                          : "volume-medium-outline"
                      }
                      size={18}
                      color={p.accent}
                    />
                    <Text style={s.toolText}>
                      {p.t(options.mute ? "Muted" : "Audio on")}
                    </Text>
                  </Pressable>
                </View>
                {showEdits && (
                  <View style={s.editFields}>
                    <View style={s.timeFields}>
                      <View style={s.fill}>
                        <Field
                          p={p}
                          label="Start at (seconds)"
                          keyboardType="decimal-pad"
                          value={startText}
                          onChangeText={setStartText}
                        />
                      </View>
                      <View style={s.fill}>
                        <Field
                          p={p}
                          label="End at (seconds, optional)"
                          keyboardType="decimal-pad"
                          value={endText}
                          placeholder={p.t("End of video")}
                          onChangeText={setEndText}
                        />
                      </View>
                    </View>
                    {options.preset !== "remux" && (
                      <Chips
                        p={p}
                        value={options.height}
                        onChange={(height) =>
                          setOptions({
                            ...options,
                            height: height as ProcessingOptions["height"],
                          })
                        }
                        items={[
                          { id: "original", label: "Default" },
                          { id: "1080", label: "1080p" },
                          { id: "720", label: "720p" },
                          { id: "480", label: "480p" },
                        ]}
                      />
                    )}
                  </View>
                )}
              </View>
            )}
            {error !== "" && (
              <Text accessibilityRole="alert" style={s.error}>
                {error}
              </Text>
            )}
            {fileNotice !== "" && (
              <Text
                accessibilityLiveRegion="polite"
                style={[s.link, { color: success }]}
              >
                {fileNotice}
              </Text>
            )}
            {jobs.length > 0 && (
              <View style={s.exports}>
                <Text accessibilityRole="header" style={s.section}>
                  {p.t("Exports")}
                </Text>
                {[...jobs].reverse().map((job) => {
                  const percent = Math.max(
                    0,
                    Math.min(100, Math.round(job.progress * 100)),
                  );
                  const complete = job.state === "complete";
                  const color =
                    job.state === "failed"
                      ? p.danger
                      : complete
                        ? success
                        : p.accent;
                  const label = job.saved
                    ? "Saved"
                    : (
                        {
                          complete: "Ready to save",
                          failed: "Export failed",
                          running: "Exporting",
                          queued: "Queued",
                          cancelled: "Cancelled",
                        } as const
                      )[job.state];
                  return (
                    <View key={job.id} style={s.exportRow}>
                      <View style={s.resultHeading}>
                        <View style={s.resultIcon}>
                          <Ionicons
                            name={
                              job.saved
                                ? "checkmark-done-outline"
                                : complete
                                  ? "checkmark-circle-outline"
                                  : job.state === "failed"
                                    ? "alert-circle-outline"
                                    : "time-outline"
                            }
                            color={color}
                            size={23}
                          />
                        </View>
                        <Pressable
                          style={s.fill}
                          accessibilityRole={job.output ? "button" : undefined}
                          accessibilityLabel={
                            job.output
                              ? `${job.source.title}. ${p.t("Open or save video")}`
                              : undefined
                          }
                          disabled={!job.output || !!fileAction}
                          onPress={() =>
                            job.output && fileMenu(job.output, job.source.title)
                          }
                        >
                          <Text
                            accessibilityLiveRegion="polite"
                            style={[s.state, { color }]}
                          >
                            {p.t(label)}
                            {job.state === "running" ? " " + percent + "%" : ""}
                          </Text>
                          <Text style={s.resultTitle} numberOfLines={1}>
                            {job.source.title}
                          </Text>
                          <Text style={s.subtle}>
                            {p.t(labels[job.options.preset])}
                            {job.outputSize !== undefined
                              ? " · " +
                                (job.outputSize / 1048576).toFixed(1) +
                                " MB"
                              : ""}
                          </Text>
                        </Pressable>
                        {job.output && (
                          <Pressable
                            accessibilityRole="button"
                            accessibilityLabel={p.t("Preview processed video")}
                            onPress={() => {
                              setPreviewOutput(job.id);
                              scroll.current?.scrollTo({
                                y: 0,
                                animated: false,
                              });
                            }}
                            style={s.iconButton}
                          >
                            <Ionicons
                              name="play-circle-outline"
                              size={29}
                              color={p.accent}
                            />
                          </Pressable>
                        )}
                        {job.output && (
                          <Pressable
                            accessibilityRole="button"
                            accessibilityLabel={p.t("Open or save video")}
                            disabled={!!fileAction}
                            onPress={() =>
                              fileMenu(job.output!, job.source.title)
                            }
                            style={[s.iconButton, !!fileAction && s.pressed]}
                          >
                            <Ionicons
                              name="ellipsis-horizontal"
                              color={p.accent}
                              size={22}
                            />
                          </Pressable>
                        )}
                        {job.output &&
                          !job.saved &&
                          pendingSave?.id !== job.id && (
                            <Pressable
                              accessibilityRole="button"
                              accessibilityLabel={p.t("Save copy to library")}
                              disabled={!!saving}
                              onPress={() => void save(job)}
                              style={[s.saveButton, !!saving && s.pressed]}
                            >
                              <Ionicons
                                name="download-outline"
                                size={18}
                                color={p.onAccent}
                              />
                              <Text style={s.saveText}>
                                {p.t(saving === job.id ? "Saving…" : "Save")}
                              </Text>
                            </Pressable>
                          )}
                      </View>
                      {job.state === "running" && (
                        <View
                          accessibilityRole="progressbar"
                          accessibilityValue={{
                            min: 0,
                            max: 100,
                            now: percent,
                          }}
                          accessibilityLabel={p.t("Exporting")}
                          style={s.progress}
                        >
                          <View
                            style={[s.progressFill, { width: `${percent}%` }]}
                          />
                        </View>
                      )}
                      {job.error && <Text style={s.error}>{job.error}</Text>}
                      {(job.state === "queued" || job.state === "running") && (
                        <Pressable
                          accessibilityRole="button"
                          onPress={() => {
                            if (job.state === "running")
                              controller.current?.abort();
                            else
                              setJobs((rows) =>
                                rows.map((row) =>
                                  row.id === job.id
                                    ? { ...row, state: "cancelled" }
                                    : row,
                                ),
                              );
                          }}
                          style={s.textAction}
                        >
                          <Text style={s.link}>{p.t("Cancel")}</Text>
                        </Pressable>
                      )}
                      {job.state === "failed" && (
                        <Pressable
                          accessibilityRole="button"
                          disabled={!nativeMediaAvailable}
                          onPress={() =>
                            setJobs((rows) =>
                              rows.map((row) =>
                                row.id === job.id
                                  ? {
                                      id: Crypto.randomUUID(),
                                      source: job.source,
                                      options: job.options,
                                      state: "queued",
                                      progress: 0,
                                    }
                                  : row,
                              ),
                            )
                          }
                          style={s.textAction}
                        >
                          <Text style={s.link}>{p.t("Retry processing")}</Text>
                        </Pressable>
                      )}
                    </View>
                  );
                })}
              </View>
            )}
          </ScrollView>
          {source && (
            <View style={s.footer}>
              <View style={s.fill}>
                <Text style={s.footerTitle}>
                  {p.t(
                    processing
                      ? "Exporting"
                      : pendingSave
                        ? "Ready to save"
                        : "MP4 video",
                  )}
                </Text>
                <Text numberOfLines={1} style={s.subtle}>
                  {processing
                    ? p.t("Keep the app open while processing.")
                    : p.t(labels[options.preset])}
                </Text>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={p.t(
                  pendingSave ? "Save copy to library" : "Process video",
                )}
                accessibilityState={{
                  disabled: pendingSave ? !!saving : !ready,
                }}
                disabled={pendingSave ? !!saving : !ready}
                onPress={() =>
                  pendingSave ? void save(pendingSave) : enqueue()
                }
                style={({ pressed }) => [
                  s.exportButton,
                  (pressed || (pendingSave ? !!saving : !ready)) && s.pressed,
                ]}
              >
                <Ionicons
                  name={pendingSave ? "download-outline" : "arrow-up-outline"}
                  color={p.onAccent}
                  size={19}
                />
                <Text style={s.exportText}>
                  {p.t(
                    saving
                      ? "Saving…"
                      : pendingSave
                        ? "Save copy"
                        : "Export video",
                  )}
                </Text>
              </Pressable>
            </View>
          )}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}
