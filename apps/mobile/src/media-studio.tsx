import { useEffect, useRef, useState } from "react";
import {
  Alert,
  AccessibilityInfo,
  findNodeHandle,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
  ActivityIndicator,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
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
import { VideoFileSheet } from "./video-file-sheet";
import { AppToast, useAppToast } from "./app-toast";
import { exportLabels, videoTitle } from "./processed-video";
import { saveVideoThumbnail } from "./video-thumbnail";
import { isManagedMedia } from "./managed-media";
import {
  ContentHubScreen,
  type Intent,
  type NodeBinding,
} from "./content-hub-ui";
import { expoAdapters } from "./content-hub-ui/expoAdapters";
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
  screen: initialScreen = "MediaTools",
  initialContentId,
  onScreenChange,
  onOpenPackage,
  p,
}: {
  contents: ContentItem[];
  onSave: (content: ContentItem) => Promise<ContentItem | void>;
  onClose: () => void;
  onImport: () => void;
  screen?: "MediaTools" | "LosslessVideoEditor" | "VideoReexport" | "CompressConvert";
  initialContentId?: string;
  onScreenChange?: (screen: "MediaTools" | "LosslessVideoEditor" | "VideoReexport" | "CompressConvert") => void;
  onOpenPackage?: (content: ContentItem) => void;
  p: Palette;
}) {
  const [screen, setScreen] = useState(initialScreen);
  const videos = contents.filter((content) =>
    content.sourceFileName.toLowerCase().endsWith(".mp4"),
  );
  const [startText, setStartText] = useState("0"),
    [endText, setEndText] = useState("");
  const [showEdits, setShowEdits] = useState(false);
  const [showVideos, setShowVideos] = useState(false);
  const [timelineWidth, setTimelineWidth] = useState(1);
  const timelineEndHandle = useRef(false);
  const scroll = useRef<ScrollView>(null);
  const s = studioStyles(p);
  const [saving, setSaving] = useState("");
  const savingJob = useRef("");
  const fileActionBusy = useRef(false);
  const [fileAction, setFileAction] = useState("");
  const { toast, showToast, dismissToast } = useAppToast();
  const insets = useSafeAreaInsets();
  const [footerHeight, setFooterHeight] = useState(72);
  const [fileSheet, setFileSheet] = useState<{
    uri: string;
    title: string;
  } | null>(null);
  const fileButtons = useRef(new Map<string, View>());
  const returnFocus = useRef<number | null>(null);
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
  useEffect(() => {
    if (initialContentId && videos.some((video) => video.id === initialContentId))
      setSelected(initialContentId);
  }, [initialContentId, contents]);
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
    let thumbnailId = "";
    try {
      try {
        thumbnailId = await saveVideoThumbnail(job.output);
      } catch {}
      const at = new Date().toISOString();
      const content = contentSchema.parse({
        ...job.source,
        id: Crypto.randomUUID(),
        title: `${videoTitle(job.source.title).slice(0, 170)} (${exportLabels[job.options.preset]})`,
        sourceFileName: exportedVideoName(
          `${videoTitle(job.source.title)}-${exportLabels[job.options.preset]}`,
        ),
        assets: [],
        discoveryKey: "",
        mediaAssetId: job.output,
        thumbnailId,
        classificationReason: `Media studio: ${job.options.preset}`,
        hash: "",
        status: job.source.caption.trim() ? "ready" : "draft",
        createdAt: at,
        updatedAt: at,
        version: 1,
        fileSize: new File(job.output).size,
        duration: job.options.end
          ? job.options.end - job.options.start
          : Math.max(0, job.source.duration - job.options.start),
      });
      await onSave(content);
      showToast("In library");
      discarded.current.delete(job.output);
      setJobs((rows) =>
        rows.map((j) => (j.id === job.id ? { ...j, saved: true } : j)),
      );
      return content;
    } catch (e) {
      if (thumbnailId) {
        try {
          const image = new File(thumbnailId);
          if (image.exists) image.delete();
        } catch {}
      }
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
    dismissToast();
    setError("");
    try {
      if (action === "open") await openVideoFile(uri);
      else if (await saveVideoFile(uri, title)) showToast("Saved to device");
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Please try again.", "error");
    } finally {
      fileActionBusy.current = false;
      setFileAction("");
    }
  }
  function fileMenu(uri: string, title: string) {
    if (fileActionBusy.current) return;
    const button = fileButtons.current.get(uri);
    returnFocus.current = button ? findNodeHandle(button) : null;
    setFileSheet({ uri, title });
  }
  function dismissFileSheet() {
    setFileSheet(null);
    requestAnimationFrame(() => {
      if (returnFocus.current)
        AccessibilityInfo.setAccessibilityFocus(returnFocus.current);
    });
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
  const nav = (next: typeof screen) => {
    setScreen(next);
    onScreenChange?.(next);
    setError("");
  };
  const uiText = (value: string, style?: object) => (
    <Text style={[{ color: p.text }, style]}>{p.t(value)}</Text>
  );
  const button = (label: string, action: () => void, disabled = false, primary = false) => (
    <Pressable accessibilityRole="button" accessibilityLabel={p.t(label)} accessibilityState={{ disabled }} disabled={disabled} onPress={action} style={({ pressed }) => ({ minHeight: 50, paddingHorizontal: 16, borderRadius: 16, alignItems: "center", justifyContent: "center", flexDirection: "row", gap: 8, backgroundColor: primary ? p.accent : p.surfaceLow, opacity: disabled ? 0.45 : pressed ? 0.75 : 1 })}>
      {uiText(label, { color: primary ? p.onAccent : p.text, fontWeight: "700" })}
    </Pressable>
  );
  const meta = jobs.filter((job) => job.state === "queued" || job.state === "running");
  const screenNames = {
    MediaTools: "MediaTools",
    LosslessVideoEditor: "Lossless Cut",
    VideoReexport: "Video Re-export",
    CompressConvert: "Compress & Convert",
  } as const;
  const mainBinding = {
    render: () => (
      <ScrollView style={{ flex: 1, backgroundColor: p.bg }} contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 28 }} keyboardShouldPersistTaps="handled">
        {!nativeMediaAvailable && <Text accessibilityRole="alert" style={{ color: p.danger }}>{p.t("Video processing requires the updated Android development build. iOS processing is not available.")}</Text>}
        {screen === "MediaTools" ? (
          <>
            {meta.length > 0 && <View style={{ padding: 14, borderRadius: 18, backgroundColor: p.surface, gap: 8 }}><Text style={{ color: p.text, fontSize: 17, fontWeight: "700" }}>{p.t("Processing")}</Text>{meta.map((job) => <View key={job.id} style={{ gap: 4 }}><Text numberOfLines={1} style={{ color: p.text }}>{job.source.title}</Text><Text style={{ color: p.muted }}>{p.t(job.state === "running" ? "Exporting" : "Queued")} · {Math.round(job.progress * 100)}%</Text></View>)}</View>}
            <Text style={{ color: p.text, fontSize: 17, fontWeight: "700" }}>{p.t("Video & Media Toolkit")}</Text>
            {([ ["LosslessVideoEditor", "Lossless Cut", "Trim a video and preserve its original quality when the source allows it"], ["VideoReexport", "Video Re-export", "Create an MP4 copy with a supported resolution preset"], ["CompressConvert", "Compress & Convert", "Create a smaller or compatible MP4 copy"] ] as const).map(([target, title, subtitle]) => <Pressable key={target} accessibilityRole="button" onPress={() => nav(target)} style={{ minHeight: 82, padding: 16, borderRadius: 18, backgroundColor: p.surface, flexDirection: "row", alignItems: "center", gap: 14 }}><View style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: p.surfaceLow, alignItems: "center", justifyContent: "center" }}><Ionicons name={target === "LosslessVideoEditor" ? "cut-outline" : target === "VideoReexport" ? "options-outline" : "contract-outline"} size={21} color={p.accent}/></View><View style={{ flex: 1, gap: 4 }}>{uiText(title, { fontWeight: "700" })}{uiText(subtitle, { color: p.muted, fontSize: 12 })}</View><Ionicons name="chevron-forward" size={18} color={p.muted}/></Pressable>)}
            <View style={{ padding: 14, borderRadius: 18, backgroundColor: p.surface, gap: 12 }}><Text style={{ color: p.text, fontWeight: "700" }}>{p.t("Your videos")}</Text>{videos.length ? videos.slice(0, 6).map((video) => <Pressable key={video.id} accessibilityRole="button" onPress={() => { setSelected(video.id); nav("LosslessVideoEditor"); }} style={{ minHeight: 50, flexDirection: "row", alignItems: "center", gap: 10 }}><Ionicons name="videocam-outline" color={p.accent} size={19}/><Text numberOfLines={1} style={{ flex: 1, color: p.text }}>{video.title}</Text><Text style={{ color: p.muted }}>{video.duration ? `${Math.round(video.duration)}s` : ""}</Text></Pressable>) : <View style={{ gap: 10 }}>{uiText("Your library has no MP4 videos yet", { color: p.muted })}{button("Import content", () => close(onImport), false, true)}</View>}</View>
          </>
        ) : (
          <>
            <Pressable accessibilityRole="button" onPress={() => setShowVideos((v) => !v)} style={{ minHeight: 50, paddingHorizontal: 12, borderRadius: 14, backgroundColor: p.surface, flexDirection: "row", alignItems: "center", gap: 10 }}><Ionicons name="videocam-outline" color={p.accent} size={19}/><Text numberOfLines={1} style={{ flex: 1, color: p.text }}>{source?.title ?? p.t("Choose a video")}</Text><Ionicons name="chevron-down" color={p.muted} size={18}/></Pressable>
            {(showVideos || !source) && <View style={{ padding: 10, borderRadius: 16, backgroundColor: p.surface, gap: 6 }}>{videos.map((video) => <Pressable key={video.id} accessibilityRole="button" onPress={() => { setSelected(video.id); setPreviewOutput(""); setShowVideos(false); setStartText("0"); setEndText(""); }} style={{ minHeight: 48, flexDirection: "row", alignItems: "center", gap: 10 }}><Text numberOfLines={1} style={{ color: p.text, flex: 1 }}>{video.title}</Text>{selected === video.id && <Ionicons name="checkmark-circle" color={p.accent} size={20}/>}</Pressable>)}</View>}
            {source && <VideoPreview key={previewJob?.output ?? source.mediaAssetId} uri={previewJob?.output ?? source.mediaAssetId} p={p}/>}
            {screen === "LosslessVideoEditor" && source && <View style={{ padding: 14, borderRadius: 18, backgroundColor: p.surface, gap: 14 }}>
              <View style={{ flexDirection: "row", justifyContent: "space-between" }}>{uiText("Timeline", { fontWeight: "700" })}{uiText(source.duration ? `${Math.round(source.duration)} sec` : "Duration unavailable", { color: p.muted })}</View>
              <View onLayout={(event) => setTimelineWidth(Math.max(1, event.nativeEvent.layout.width))} onStartShouldSetResponder={() => Boolean(source.duration)} onMoveShouldSetResponder={() => Boolean(source.duration)} onResponderGrant={(event) => { const x = event.nativeEvent.locationX; const startX = Number(startText || 0) / Math.max(1, source.duration) * timelineWidth; const endX = Number(endText || source.duration) / Math.max(1, source.duration) * timelineWidth; timelineEndHandle.current = Math.abs(x - endX) < Math.abs(x - startX); const seconds = Math.max(0, Math.min(source.duration, x / timelineWidth * source.duration)); timelineEndHandle.current ? setEndText(String(seconds.toFixed(2))) : setStartText(String(seconds.toFixed(2))); }} onResponderMove={(event) => { const seconds = Math.max(0, Math.min(source.duration, event.nativeEvent.locationX / timelineWidth * source.duration)); if (timelineEndHandle.current) setEndText(String(seconds.toFixed(2))); else setStartText(String(seconds.toFixed(2))); }} style={{ height: 54, borderRadius: 12, backgroundColor: p.surfaceLow, justifyContent: "center", paddingHorizontal: 8 }}><View style={{ height: 27, borderRadius: 7, backgroundColor: p.accent, opacity: 0.8 }}/><View pointerEvents="none" style={{ position: "absolute", left: `${Math.min(94, Math.max(3, (Number(startText || 0) / Math.max(1, source.duration)) * 100))}%`, top: 6, width: 8, height: 42, borderRadius: 4, backgroundColor: p.text }}/><View pointerEvents="none" style={{ position: "absolute", left: `${Math.min(94, Math.max(3, (Number(endText || source.duration) / Math.max(1, source.duration)) * 100))}%`, top: 6, width: 8, height: 42, borderRadius: 4, backgroundColor: p.text }}/></View>
              <View style={{ flexDirection: "row", gap: 10 }}><View style={{ flex: 1 }}><Field p={p} label="Start at (seconds)" keyboardType="decimal-pad" value={startText} onChangeText={setStartText}/></View><View style={{ flex: 1 }}><Field p={p} label="End at (seconds, optional)" keyboardType="decimal-pad" value={endText} placeholder={p.t("End of video")} onChangeText={setEndText}/></View></View>
              <Text style={{ color: p.muted, fontSize: 12 }}>{p.t("The native processor validates trim points. Lossless stream copy may adjust cut points to source keyframes.")}</Text>
            </View>}
            {screen !== "LosslessVideoEditor" && source && <View style={{ padding: 14, borderRadius: 18, backgroundColor: p.surface, gap: 12 }}><Text style={{ color: p.text, fontWeight: "700" }}>{p.t(screen === "VideoReexport" ? "Quality Presets" : "Output")}</Text><View style={{ flexDirection: "row", gap: 8 }}>{(["compatible", "compact"] as const).map((preset) => <Pressable key={preset} accessibilityRole="radio" accessibilityState={{ checked: options.preset === preset }} onPress={() => setOptions(processingSchema.parse({ ...options, preset, height: preset === "compact" ? "720" : "original" }))} style={{ flex: 1, minHeight: 58, borderRadius: 14, padding: 10, backgroundColor: options.preset === preset ? p.accent : p.surfaceLow, alignItems: "center", justifyContent: "center" }}><Text style={{ color: options.preset === preset ? p.onAccent : p.text, fontWeight: "700" }}>{p.t(preset === "compact" ? "Smaller 720p" : "Compatible MP4")}</Text></Pressable>)}</View><Text style={{ color: p.muted }}>{p.t("Uses the device's supported H.264/AAC processing settings. Output size and duration depend on the source and device.")}</Text></View>}
            {source && <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 8 }}><Pressable accessibilityRole="switch" accessibilityState={{ checked: !options.mute }} onPress={() => setOptions({ ...options, mute: !options.mute })} style={{ minHeight: 48, flexDirection: "row", alignItems: "center", gap: 8 }}><Ionicons name={options.mute ? "volume-mute-outline" : "volume-medium-outline"} size={20} color={p.accent}/><Text style={{ color: p.text }}>{p.t(options.mute ? "Muted" : "Audio on")}</Text></Pressable><Pressable onPress={() => setShowEdits((v) => !v)} style={{ minHeight: 48, flexDirection: "row", alignItems: "center", gap: 8 }}><Ionicons name="cut-outline" size={19} color={p.accent}/><Text style={{ color: p.text }}>{p.t("Trim & resolution")}</Text></Pressable></View>}
            {showEdits && screen !== "LosslessVideoEditor" && source && <View style={{ flexDirection: "row", gap: 10, padding: 12, borderRadius: 16, backgroundColor: p.surface }}><View style={{ flex: 1 }}><Field p={p} label="Start at (seconds)" keyboardType="decimal-pad" value={startText} onChangeText={setStartText}/></View><View style={{ flex: 1 }}><Field p={p} label="End at (seconds, optional)" keyboardType="decimal-pad" value={endText} placeholder={p.t("End of video")} onChangeText={setEndText}/></View></View>}
          </>
        )}
        {error !== "" && <Text accessibilityRole="alert" style={{ color: p.danger }}>{error}</Text>}
        {jobs.filter((job) => job.output || job.state === "failed").map((job) => <View key={job.id} style={{ padding: 14, borderRadius: 16, backgroundColor: p.surface, gap: 8 }}><Text style={{ color: job.state === "failed" ? p.danger : p.accent, fontWeight: "700" }}>{p.t(job.saved ? "In library" : job.state === "failed" ? "Export failed" : "Ready to save")}</Text><Text numberOfLines={1} style={{ color: p.text }}>{job.source.title}</Text><View style={{ flexDirection: "row", gap: 8 }}>{job.output && button("Save to library", () => void save(job), !!saving, true)}{job.output && button("Prepare package", async () => { const item = await save(job); if (item) onOpenPackage?.(item); }, !!saving)}{job.output && button("Open or save video", () => fileMenu(job.output!, job.source.title))}</View>{job.error && <Text style={{ color: p.danger }}>{job.error}</Text>}</View>)}
      </ScrollView>
    ),
  };
  const actionIds = screen === "MediaTools"
    ? ["MediaTools/theme-toggle", "MediaTools/header.1.1"]
    : screen === "LosslessVideoEditor"
      ? ["LosslessVideoEditor/header.1.1", "LosslessVideoEditor/header.2.1", "LosslessVideoEditor/theme-toggle", "LosslessVideoEditor/footer.1", "LosslessVideoEditor/open-export-sheet"]
      : screen === "VideoReexport"
        ? ["VideoReexport/header.1.1", "VideoReexport/theme-toggle", "VideoReexport/footer.1", "VideoReexport/footer.2", "VideoReexport/main.2.2.1", "VideoReexport/main.2.2.2"]
        : ["CompressConvert/header.1.1", "CompressConvert/theme-toggle", "CompressConvert/footer.1", "CompressConvert/main.2.2.1", "CompressConvert/main.2.2.2"];
  const bindings: Record<string, NodeBinding> = {
    [`${screen}/main`]: mainBinding,
    [`${screen}/header.1.2.1`]: { text: p.t(screenNames[screen]) },
    ...(screen === "LosslessVideoEditor" ? { "LosslessVideoEditor/footer": { render: () => <View style={{ flexDirection: "row", gap: 10, padding: 14, backgroundColor: p.bg }}>{button("Save to library", () => pendingSave && void save(pendingSave), !!saving || !pendingSave)}{button(pendingSave ? "Prepare Package" : "Export Cut", () => pendingSave ? void save(pendingSave).then((item) => item && onOpenPackage?.(item)) : enqueue(), !pendingSave && !ready || !!saving, true)}</View> } } : {}),
    ...(screen === "VideoReexport" ? { "VideoReexport/footer": { render: () => <View style={{ flexDirection: "row", gap: 10, padding: 14, backgroundColor: p.bg }}>{pendingSave ? button("Save to library", () => void save(pendingSave), !!saving) : null}{button(pendingSave ? "Prepare Package" : "Export video", () => pendingSave ? void save(pendingSave).then((item) => item && onOpenPackage?.(item)) : enqueue(), !pendingSave && !ready || !!saving, true)}</View> } } : {}),
    ...(screen === "CompressConvert" ? { "CompressConvert/footer.1": { label: p.t(pendingSave ? "Save to library" : "Start Compression"), disabled: !pendingSave && !ready } } : {}),
  };
  const legacyToast = toast;
  const legacyFileSheet = fileSheet;
  const legacyToastMessage = legacyToast?.message ?? "";
  const legacyToastKind = legacyToast?.kind ?? "success";
  const legacyFileUri = legacyFileSheet?.uri ?? "";
  const legacyFileTitle = legacyFileSheet?.title ?? "";
  return (
    <Modal visible animationType="none" onRequestClose={() => screen === "MediaTools" ? close() : nav("MediaTools")}>
      <SafeAreaView style={{ flex: 1, backgroundColor: p.bg }} edges={["top", "bottom"]}>
        <ContentHubScreen screen={screen} mode="connected" theme={p.dark ? "dark" : "light"} translate={p.t} bindings={bindings} enabledActions={new Set(actionIds)} onThemeChange={(theme) => p.setTheme(theme)} onNavigate={(target) => target === "MediaTools" ? nav("MediaTools") : target === "HomeWorkspace" ? close() : undefined} onIntent={(intent: Intent) => {
          if (intent.id.endsWith("theme-toggle")) p.setTheme(p.dark ? "light" : "dark");
          else if (intent.target === "MediaTools" || intent.id.endsWith("header.1.1")) nav("MediaTools");
          else if (intent.target === "HomeWorkspace") close();
          else if (intent.id === "LosslessVideoEditor/header.2.1") nav("VideoReexport");
          else if (intent.id === "LosslessVideoEditor/open-export-sheet" || intent.id === "VideoReexport/footer.1" || intent.id === "CompressConvert/footer.1") pendingSave ? void save(pendingSave) : enqueue();
          else if (intent.id === "VideoReexport/footer.2") pendingSave && void save(pendingSave).then((item) => item && onOpenPackage?.(item));
          else if (intent.id === "VideoReexport/main.2.2.1") setOptions(processingSchema.parse({ ...options, preset: "compatible", height: "original" }));
          else if (intent.id === "VideoReexport/main.2.2.2") setOptions(processingSchema.parse({ ...options, preset: "compact", height: "720" }));
          else if (intent.id === "CompressConvert/main.2.2.1") setOptions(processingSchema.parse({ ...options, preset: "compact" }));
          else if (intent.id === "CompressConvert/main.2.2.2") setOptions(processingSchema.parse({ ...options, preset: "compatible" }));
        }} insets={{ top: 0, bottom: insets.bottom }} adapters={expoAdapters}/>
        {toast && <AppToast p={p} message={toast.message} kind={toast.kind} bottom={insets.bottom + 12} onDismiss={dismissToast}/>}
        {fileSheet && <VideoFileSheet title={fileSheet.title} canSave={canSaveVideo()} canOpen={canOpenVideo()} p={p} onClose={dismissFileSheet} onAction={(action) => { const { uri, title } = fileSheet; setFileSheet(null); void fileActions(uri, title, action); }}/>}
      </SafeAreaView>
    </Modal>
  );
  return (
    <Modal
      onRequestClose={() => (fileSheet ? dismissFileSheet() : close())}
      animationType="none"
    >
      <SafeAreaView style={s.safe}>
        <KeyboardAvoidingView
          accessibilityElementsHidden={!!fileSheet}
          importantForAccessibility={fileSheet ? "no-hide-descendants" : "auto"}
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
                    ? "In library"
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
                            ref={(node) => {
                              if (node)
                                fileButtons.current.set(job.output!, node);
                              else fileButtons.current.delete(job.output!);
                            }}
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
                              accessibilityLabel={p.t("Save to library")}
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
            <View
              style={s.footer}
              onLayout={(event) =>
                setFooterHeight(event.nativeEvent.layout.height)
              }
            >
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
                  pendingSave ? "Save to library" : "Process video",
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
                        ? "Save to library"
                        : "Export video",
                  )}
                </Text>
              </Pressable>
            </View>
          )}
        </KeyboardAvoidingView>
        {legacyToast && !legacyFileSheet && (
          <AppToast
            p={p}
            message={legacyToastMessage}
            kind={legacyToastKind}
            bottom={footerHeight + insets.bottom + 12}
            onDismiss={dismissToast}
          />
        )}
        {legacyFileSheet && (
          <VideoFileSheet
            title={legacyFileTitle}
            canSave={canSaveVideo()}
            canOpen={canOpenVideo()}
            p={p}
            onClose={dismissFileSheet}
            onAction={(action) => {
              const uri = legacyFileUri;
              const title = legacyFileTitle;
              setFileSheet(null);
              void fileActions(uri, title, action);
            }}
          />
        )}
      </SafeAreaView>
    </Modal>
  );
}
