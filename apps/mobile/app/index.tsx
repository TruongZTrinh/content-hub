import { NativeMediaInspector } from "../src/media-inspector";
import { createNativeBackup, prepareNativeBackup } from "../src/backup";
import { BottomNav } from "../src/bottom-nav";
import Ionicons from "@expo/vector-icons/Ionicons";
import { NativeMediaStudio } from "../src/media-studio";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  AppState,
  Platform,
  Alert,
  FlatList,
  Image,
  Linking,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as DocumentPicker from "expo-document-picker";
import { File, Directory, Paths } from "expo-file-system";
import * as Clipboard from "expo-clipboard";
import * as Sharing from "expo-sharing";
import * as Crypto from "expo-crypto";
import * as Haptics from "expo-haptics";
import * as Notifications from "expo-notifications";
import * as VideoThumbnails from "expo-video-thumbnails";
import { VideoPreview } from "../src/video-preview";
import {
  classifyChannel,
  contentAssets,
  validateMedia,
  mimeFor,
  parseCaption,
  emptyLibrary,
  validateLibrary,
  contentSchema,
  channelSchema,
  taskSchema,
  matchFiles,
  captionParts,
  fullCaption,
  publishTask,
  type ContentItem,
  type Channel,
  type Library,
  type PublishingTask,
  type FileEntry,
  type Match,
} from "@content/core";
import { unpack, readDocument, limits } from "@content/core/import-engine";
import { NativeCarousel } from "../src/carousel";
import { InboxSources } from "../src/inbox-sources";
import { inboxBridge, scanInbox } from "../src/inbox";
import { isManagedMedia } from "../src/managed-media";
import { videoDuration } from "../src/media";
import { openLibrary, saveLibrary } from "../src/library";
import { Btn, Field, Chips, Sheet, Card, Heading, usePalette } from "../src/ui";
type Tab = "library" | "import" | "queue" | "channels" | "settings";
type Review = Match & {
  selected: boolean;
  mediaName: string;
  documentName: string;
  caption: string;
  channelId: string;
  error: string;
};
type Editor =
  | {
      kind: "content";
      content: ContentItem;
      title: string;
      caption: string;
      targets: string[];
      schedule: string;
    }
  | {
      kind: "channel";
      channel?: Channel;
      name: string;
      username: string;
      platform: Channel["platform"];
      profileUrl: string;
      category?: string;
      language?: Channel["language"];
      notes?: string;
    }
  | {
      kind: "publish";
      task: PublishingTask;
      url: string;
    }
  | {
      kind: "template";
      id?: string;
      name: string;
      text: string;
    };
const eText = (e: unknown) =>
  e instanceof Error ? e.message : "Please try again.";
export default function ContentApp() {
  const quick = useLocalSearchParams<{
    quick?: string;
  }>();
  const p = usePalette("#784a92"),
    [data, setData] = useState<Library | null>(null),
    [tab, setTab] = useState<Tab>("library"),
    [query, setQuery] = useState(""),
    [status, setStatus] = useState("all"),
    [channel, setChannel] = useState("all"),
    [reviews, setReviews] = useState<Review[]>([]),
    [editor, setEditor] = useState<Editor | null>(null),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [toast, setToast] = useState(""),
    [progress, setProgress] = useState(""),
    [studioOpen, setStudioOpen] = useState(false);
  const [selecting, setSelecting] = useState(false),
    [selectedIds, setSelectedIds] = useState<string[]>([]),
    [bulkFolder, setBulkFolder] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  useEffect(() => {
    setSelectedIds([]);
    setSelecting(false);
  }, [tab, query]);
  const t = p.t;
  const libraryList = useRef<FlatList<ContentItem>>(null);
  const editedFiles = useRef<File[]>([]);
  const busyRef = useRef(false);
  const current = useRef<Library | null>(null),
    sourceUris = useRef(new Map<string, string>());
  useEffect(() => {
    openLibrary()
      .then((d) => {
        current.current = d;
        setData(d);
      })
      .catch((e) => setError(eText(e)));
  }, []);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 4000);
    return () => clearTimeout(timer);
  }, [toast]);
  async function run(fn: () => Promise<void>) {
    if (busyRef.current) return;
    busyRef.current = true;
    setBusy(true);
    setError("");
    try {
      await fn();
    } catch (e) {
      setError(eText(e));
    } finally {
      busyRef.current = false;
      setBusy(false);
      setProgress("");
    }
  }
  useEffect(() => {
    if (quick.quick === "import" || quick.quick === "queue")
      setTab(quick.quick);
  }, [quick.quick]);
  function notice(text: string) {
    setToast(text);
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }
  async function persist(value: Library) {
    const d = validateLibrary(value);
    await saveLibrary(d);
    current.current = d;
    setData(d);
  }
  function edit(c: ContentItem) {
    setError("");
    setEditor({
      kind: "content",
      content: c,
      title: c.title,
      caption: c.caption,
      targets: current
        .current!.tasks.filter(
          (t) => t.contentId === c.id && t.status !== "cancelled",
        )
        .map((t) => t.channelId),
      schedule:
        current.current!.tasks.find(
          (t) => t.contentId === c.id && t.status === "scheduled",
        )?.scheduledAt ?? "",
    });
  }
  async function copy(c: ContentItem) {
    await Clipboard.setStringAsync(fullCaption(c));
    notice("Caption copied");
  }
  async function share(c: ContentItem, taskId?: string) {
    await run(async () => {
      const assets = contentAssets(c);
      if (
        !assets.length ||
        assets.some((a) => !isManagedMedia(a.id) || !new File(a.id).exists)
      )
        throw Error("Media is missing. Relink the file from content details.");
      await Clipboard.setStringAsync(fullCaption(c));
      if (inboxBridge) await inboxBridge.share(assets.map((a) => a.id));
      else if (assets.length === 1 && (await Sharing.isAvailableAsync()))
        await Sharing.shareAsync(assets[0].id, {
          mimeType: assets[0].mimeType,
        });
      else
        throw Error(
          "Multiple-image sharing requires the rebuilt Android app. Copy the caption and select original images in your target app.",
        );
      if (taskId)
        await persist({
          ...current.current!,
          tasks: current.current!.tasks.map((task) =>
            task.id === taskId && task.status !== "published"
              ? {
                  ...task,
                  preparedAt: new Date().toISOString(),
                  publishingText: fullCaption(c),
                }
              : task,
          ),
        });
      notice("Caption copied. Confirm publication only after posting.");
    });
  }
  async function pickMediaLibrary() {
    await run(async () => {
      if (!inboxBridge)
        throw Error("Rebuild the Android app to choose library media.");
      const files = await inboxBridge.pickMedia();
      if (!files.length) return;
      const source = current.current!.sources.find(
        (s) => s.id === "incoming",
      ) ?? {
        id: "incoming",
        uri: "incoming:",
        name: "Shared to Content Hub",
        channelId: "",
        files: [],
        lastScan: "",
        error: "",
      };
      const result = await scanInbox(current.current!, source, files, persist);
      notice(
        `${result.added} added; ${result.updated} updated; ${result.duplicates} duplicates; ${result.issues} need review; ${result.waiting} incomplete`,
      );
    });
  }
  async function scanSources() {
    if (!current.current || !inboxBridge) return;
    await run(async () => {
      setProgress("Scanning Inbox folders…");
      for (const source of current.current!.sources.filter((s) =>
        s.uri.startsWith("content:"),
      )) {
        try {
          await scanInbox(
            current.current!,
            source,
            await inboxBridge!.scan(source.uri),
            persist,
          );
        } catch (e) {
          await persist({
            ...current.current!,
            sources: current.current!.sources.map((s) =>
              s.id === source.id ? { ...s, error: eText(e) } : s,
            ),
          });
        }
      }
      const files = await inboxBridge!.takeIncoming();
      if (files.length) {
        const source = current.current!.sources.find(
          (s) => s.id === "incoming",
        ) ?? {
          id: "incoming",
          uri: "incoming:",
          name: "Shared to Content Hub",
          channelId: "",
          files: [],
          lastScan: "",
          error: "",
        };
        await scanInbox(current.current!, source, files, persist);
      }
      notice(
        "Inbox scan finished. Review captions and channels before sharing.",
      );
    });
  }
  const sourceKey = data?.sources
    .filter((s) => s.uri.startsWith("content:"))
    .map((s) => s.uri)
    .join("|");
  useEffect(() => {
    if (!data || !inboxBridge) return;
    void scanSources();
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") void scanSources();
    });
    return () => subscription.remove();
  }, [!!data, sourceKey]);
  async function pickFiles(folder = false) {
    await run(async () => {
      let entries: FileEntry[] = [];
      sourceUris.current.clear();
      const picked = folder
        ? await (async () => {
            const dir = await Directory.pickDirectoryAsync();
            return dir
              .list()
              .filter((f): f is File => f instanceof File)
              .map((f) => ({ name: f.name, uri: f.uri, size: f.size }));
          })()
        : await (async () => {
            const result = await DocumentPicker.getDocumentAsync({
              multiple: true,
              copyToCacheDirectory: true,
              type: [
                "video/mp4",
                "video/quicktime",
                "image/webp",
                "text/markdown",
                "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                "text/plain",
                "application/zip",
                "image/jpeg",
                "image/png",
              ],
            });
            return result.canceled ? [] : result.assets;
          })();
      for (const a of picked) {
        const file = new File(a.uri);
        if (file.size > limits.entry)
          throw Error(`${a.name}: maximum 250 MB per file.`);
        if (/\.zip$/i.test(a.name))
          entries.push(...(await unpack(await file.bytes())));
        else {
          sourceUris.current.set(a.name, a.uri);
          entries.push({
            name: a.name,
            size: file.size,
            bytes: () => file.bytes(),
          });
        }
      }
      if (
        entries.length > limits.files ||
        entries.reduce((sum, f) => sum + f.size, 0) > limits.total
      )
        throw Error("Maximum 500 files and 1 GB per import.");
      const rows: Review[] = [];
      for (const match of matchFiles(entries)) {
        let caption = "",
          error = "";
        if (match.documents.length === 1)
          try {
            caption = await readDocument(match.documents[0]);
          } catch (e) {
            error = eText(e);
          }
        rows.push({
          ...match,
          selected: match.state === "matched" && !error,
          mediaName:
            match.media.length === 1 || match.carousel
              ? match.media[0].name
              : "",
          documentName:
            match.documents.length === 1 ? match.documents[0].name : "",
          caption,
          channelId: classifyChannel(current.current!.channels, {
            path: match.media[0]?.name ?? match.key,
            text: caption,
          }).channelId,
          error,
        });
      }
      setReviews(rows);
      if (picked.length && !rows.length)
        throw Error("No supported files found.");
    });
  }
  function changeReview(index: number, patch: Partial<Review>) {
    setReviews((rows) =>
      rows.map((r, i) => (i === index ? { ...r, ...patch } : r)),
    );
  }
  async function commitImport() {
    await run(async () => {
      const selected = reviews.filter((r) => r.selected);
      if (!selected.length) throw Error("Select content to import.");
      let next = structuredClone(current.current!);
      const created: File[] = [];
      const directory = new Directory(Paths.document, "media");
      directory.create({ idempotent: true, intermediates: true });
      try {
        let skipped = 0;
        for (const [index, r] of selected.entries()) {
          setProgress(`Preparing ${index + 1} of ${selected.length}…`);
          const media = r.carousel
            ? r.media
            : r.media.filter((f) => f.name === r.mediaName);
          if (!media.length) throw Error(`${r.key}: choose media.`);
          const assets = [];
          for (const f of media) {
            const bytes = await f.bytes();
            validateMedia(bytes, f.name);
            const hash = Array.from(
              new Uint8Array(
                await Crypto.digest(
                  Crypto.CryptoDigestAlgorithm.SHA256,
                  new Uint8Array(bytes),
                ),
              ),
              (v) => v.toString(16).padStart(2, "0"),
            ).join("");
            const file = new File(
              directory,
              `${Crypto.randomUUID()}.${f.name.split(".").pop()!.toLowerCase()}`,
            );
            file.create();
            file.write(bytes);
            created.push(file);
            assets.push({
              id: file.uri,
              filename: f.name,
              mimeType: mimeFor(f.name),
              hash,
            });
          }
          const hash = assets
            .map((a) => a.hash)
            .sort()
            .join(":");
          if (next.contents.some((c) => c.hash === hash)) {
            for (const a of assets) {
              const file = new File(a.id);
              if (file.exists) file.delete();
            }
            skipped++;
            continue;
          }
          let thumbnailId = assets[0].mimeType.startsWith("image/")
              ? assets[0].id
              : "",
            duration = 0;
          if (assets[0].mimeType.startsWith("video/")) {
            duration = await videoDuration(assets[0].id);
            try {
              const thumb = await VideoThumbnails.getThumbnailAsync(
                assets[0].id,
                { time: 200, quality: 0.6 },
              );
              const image = new File(directory, `${Crypto.randomUUID()}.jpg`);
              new File(thumb.uri).copy(image);
              created.push(image);
              thumbnailId = image.uri;
            } catch {}
          }
          const at = new Date().toISOString();
          const c = contentSchema.parse({
            id: Crypto.randomUUID(),
            title: r.key,
            sourceFileName: assets[0].filename,
            mediaAssetId: assets[0].id,
            assets,
            thumbnailId,
            ...captionParts(r.caption),
            status: r.caption.trim() ? "ready" : "draft",
            duration,
            hash,
            createdAt: at,
            updatedAt: at,
            version: 1,
          });
          next.contents.push(c);
          if (r.channelId)
            next.tasks.push({
              id: Crypto.randomUUID(),
              contentId: c.id,
              channelId: r.channelId,
              status: "pending",
            });
        }
        await persist(next);
        setReviews([]);
        setTab("library");
        notice(
          `${selected.length - skipped} imported · ${skipped} duplicates skipped`,
        );
      } catch (e) {
        for (const f of created) if (f.exists) f.delete();
        throw e;
      }
    });
  }
  async function saveEditor() {
    if (!editor) return;
    await run(async () => {
      let next = structuredClone(current.current!);
      if (editor.kind === "channel") {
        const c = channelSchema.parse({
          ...editor.channel,
          id: editor.channel?.id ?? Crypto.randomUUID(),
          name: editor.name,
          username: editor.username,
          platform: editor.platform,
          profileUrl: editor.profileUrl,
          color: editor.channel?.color ?? "#784a92",
          category: editor.category ?? editor.channel?.category ?? "",
          language: editor.language ?? editor.channel?.language ?? "en",
          notes: editor.notes ?? editor.channel?.notes ?? "",
        });
        next.channels = [...next.channels.filter((ch) => ch.id !== c.id), c];
      }
      if (editor.kind === "template") {
        if (!editor.name.trim() || !editor.text.trim())
          throw Error("Enter a template name and text.");
        const id = editor.id ?? Crypto.randomUUID();
        next.templates = [
          ...next.templates.filter((t) => t.id !== id),
          { id, name: editor.name, text: editor.text },
        ];
      }
      if (editor.kind === "content") {
        const c = contentSchema.parse({
          ...editor.content,
          title: editor.title,
          ...captionParts(editor.caption),
          originalCaptionText: editor.content.originalCaptionText,
          sourceUrl: editor.content.sourceUrl,
          license: editor.content.license,
          attribution: editor.content.attribution,
          mediaAssetId:
            editor.content.assets[0]?.id ?? editor.content.mediaAssetId,
          sourceFileName:
            editor.content.assets[0]?.filename ?? editor.content.sourceFileName,
          thumbnailId: editor.content.assets[0]?.mimeType.startsWith("image/")
            ? editor.content.assets[0].id
            : editor.content.thumbnailId,
          hash: editor.content.assets.length
            ? editor.content.assets
                .map((a) => a.hash)
                .sort()
                .join(":")
            : editor.content.hash,
          status: editor.content.status,
          updatedAt: new Date().toISOString(),
          version: editor.content.version + 1,
        });
        next.contents = next.contents.map((v) => (v.id === c.id ? c : v));
        for (const channelId of editor.targets) {
          const task = next.tasks.find(
            (t) =>
              t.contentId === c.id &&
              t.channelId === channelId &&
              t.status !== "cancelled",
          );
          const scheduledAt = editor.schedule
            ? new Date(editor.schedule).toISOString()
            : undefined;
          if (task && task.status !== "published")
            Object.assign(
              task,
              taskSchema.parse({
                ...task,
                status: scheduledAt ? "scheduled" : "pending",
                scheduledAt,
              }),
            );
          else if (!task)
            next.tasks.push(
              taskSchema.parse({
                id: Crypto.randomUUID(),
                contentId: c.id,
                channelId,
                status: scheduledAt ? "scheduled" : "pending",
                scheduledAt,
              }),
            );
        }
        next.tasks = next.tasks.map((t) =>
          t.contentId === c.id &&
          !editor.targets.includes(t.channelId) &&
          t.status !== "published"
            ? { ...t, status: "cancelled" }
            : t,
        );
      }
      if (editor.kind === "publish")
        next = publishTask(next, editor.task.id, true, editor.url);
      await persist(next);
      setEditor(null);
      notice("Saved");
    });
  }
  useEffect(() => {
    if (editor) return;
    const refs = new Set(
      current.current?.contents.flatMap((c) =>
        contentAssets(c).map((a) => a.id),
      ) ?? [],
    );
    for (const file of editedFiles.current)
      if (!refs.has(file.uri) && file.exists) file.delete();
    editedFiles.current = [];
  }, [editor]);
  async function replacePhoto(assetId: string) {
    if (editor?.kind !== "content") return;
    const snapshot = editor;
    await run(async () => {
      const result = await DocumentPicker.getDocumentAsync({
        type: ["image/jpeg", "image/png", "image/webp"],
        copyToCacheDirectory: true,
      });
      if (result.canceled) return;
      const selected = result.assets[0],
        original = new File(selected.uri);
      if (original.size > limits.entry) throw Error("Photo exceeds 250 MB.");
      const bytes = await original.bytes();
      validateMedia(bytes, selected.name);
      const directory = new Directory(Paths.document, "media");
      directory.create({ idempotent: true, intermediates: true });
      const file = new File(
        directory,
        `${Crypto.randomUUID()}.${selected.name.split(".").pop()!.toLowerCase()}`,
      );
      original.copy(file);
      editedFiles.current.push(file);
      const hash = Array.from(
        new Uint8Array(
          await Crypto.digest(
            Crypto.CryptoDigestAlgorithm.SHA256,
            new Uint8Array(bytes),
          ),
        ),
        (v) => v.toString(16).padStart(2, "0"),
      ).join("");
      setEditor({
        ...snapshot,
        content: {
          ...snapshot.content,
          assets: snapshot.content.assets.map((a) =>
            a.id === assetId
              ? {
                  id: file.uri,
                  filename: selected.name,
                  mimeType: mimeFor(selected.name),
                  hash,
                }
              : a,
          ),
        },
      });
    });
  }
  async function relink(c: ContentItem) {
    await run(async () => {
      if (c.assets.length > 1)
        throw Error(
          "Use Replace photo next to each image to preserve the rest of the carousel.",
        );
      const picked = await DocumentPicker.getDocumentAsync({
        type: ["video/mp4", "image/jpeg", "image/png"],
        copyToCacheDirectory: true,
      });
      if (picked.canceled) return;
      const a = picked.assets[0],
        f = new File(a.uri);
      if (f.size > limits.entry) throw Error("Media exceeds 250 MB.");
      const dir = new Directory(Paths.document, "media");
      dir.create({ idempotent: true, intermediates: true });
      const dest = new File(
        dir,
        `${Crypto.randomUUID()}.${a.name.split(".").pop()}`,
      );
      validateMedia(await f.bytes(), a.name);
      f.copy(dest);
      try {
        await persist({
          ...current.current!,
          contents: current.current!.contents.map((v) =>
            v.id === c.id
              ? {
                  ...v,
                  assets: [],
                  mediaAssetId: dest.uri,
                  sourceFileName: a.name,
                  version: v.version + 1,
                }
              : v,
          ),
        });
        setEditor(null);
        notice("Media relinked");
      } catch (e) {
        dest.delete();
        throw e;
      }
    });
  }
  function deleteContent(c: ContentItem) {
    Alert.alert(
      "Delete content?",
      "The managed media and publishing history will also be removed.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () =>
            void run(async () => {
              const next = {
                ...current.current!,
                contents: current.current!.contents.filter(
                  (v) => v.id !== c.id,
                ),
                tasks: current.current!.tasks.filter(
                  (t) => t.contentId !== c.id,
                ),
              };
              await persist(next);
              for (const uri of new Set([
                ...contentAssets(c).map((a) => a.id),
                c.thumbnailId,
              ]))
                if (isManagedMedia(uri)) {
                  const f = new File(uri);
                  if (f.exists) f.delete();
                }
              setEditor(null);
              notice("Content deleted");
            }),
        },
      ],
    );
  }
  async function updateReminders() {
    await run(async () => {
      if (Platform.OS === "android")
        await Notifications.setNotificationChannelAsync("default", {
          name: "Publishing reminders",
          importance: Notifications.AndroidImportance.DEFAULT,
        });
      if (!(await Notifications.requestPermissionsAsync()).granted)
        throw Error("Enable notifications in device settings.");
      await Notifications.cancelAllScheduledNotificationsAsync();
      for (const task of current.current!.tasks)
        if (
          task.status === "scheduled" &&
          task.scheduledAt &&
          Date.parse(task.scheduledAt) > Date.now()
        )
          await Notifications.scheduleNotificationAsync({
            content: {
              title: "Content ready to publish",
              body:
                current.current!.contents.find((c) => c.id === task.contentId)
                  ?.title ?? "Open your publishing queue",
            },
            trigger: {
              type: Notifications.SchedulableTriggerInputTypes.DATE,
              date: new Date(task.scheduledAt),
            },
          });
      notice("Publishing reminders updated");
    });
  }
  async function exportCompleteBackup() {
    await run(async () => {
      setProgress(t("Preparing complete backup…"));
      const uri = await createNativeBackup(current.current!);
      // The receiver may read after the sharesheet closes. Native retains this
      // app-owned export for up to 48h instead of deleting it immediately.
      await Sharing.shareAsync(uri, {
        mimeType: "application/zip",
        dialogTitle: t("Complete library backup"),
      });
    });
  }
  async function restoreCompleteBackup() {
    await run(async () => {
      const result = await DocumentPicker.getDocumentAsync({
        type: ["application/zip", "application/x-zip-compressed"],
        copyToCacheDirectory: true,
      });
      if (result.canceled) return;
      setProgress(t("Checking backup integrity…"));
      const prepared = await prepareNativeBackup(result.assets[0].uri);
      let accepted = false;
      try {
        accepted = await new Promise<boolean>((resolve) =>
          Alert.alert(
            t("Restore complete backup"),
            p.language === "vi"
              ? `Thay thư viện bằng ${prepared.manifest.library.contents.length} nội dung và ${prepared.manifest.assets.length} tệp? Hãy sao lưu trước. Tệp cũ được giữ đến khi bạn dọn thủ công.`
              : `Replace your library with ${prepared.manifest.library.contents.length} content items and ${prepared.manifest.assets.length} files? Make a backup first. Old files stay until you clean them manually.`,
            [
              {
                text: t("Cancel"),
                style: "cancel",
                onPress: () => resolve(false),
              },
              {
                text: t("Restore complete backup"),
                style: "destructive",
                onPress: () => resolve(true),
              },
            ],
            { cancelable: true, onDismiss: () => resolve(false) },
          ),
        );
      } finally {
        if (!accepted) await prepared.cancel();
      }
      if (!accepted) return;
      setProgress(t("Restoring media…"));
      await prepared.restore(persist);
      notice(t("Complete backup restored"));
    });
  }
  async function exportMetadata() {
    await run(async () => {
      const file = new File(Paths.cache, `content-hub-${Date.now()}.json`);
      file.create();
      file.write(JSON.stringify(current.current, null, 2));
      try {
        await Sharing.shareAsync(file.uri, { mimeType: "application/json" });
      } finally {
        if (file.exists) file.delete();
      }
    });
  }
  if (!data)
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: p.bg, padding: 24 }}>
        <Text style={{ color: p.text, fontSize: 24 }}>{t("Content Hub")}</Text>
        <Text style={{ color: p.muted }}>
          {error || "Opening your library…"}
        </Text>
      </SafeAreaView>
    );
  const filtered = data.contents.filter(
    (c) =>
      (status === "all" ||
        c.status === status ||
        (status === "missing-caption" && !c.caption.trim()) ||
        (status === "unclassified" &&
          !data.tasks.some(
            (t) => t.contentId === c.id && t.status !== "cancelled",
          )) ||
        (status === "published" &&
          data.tasks.some(
            (t) => t.contentId === c.id && t.status === "published",
          ))) &&
      (channel === "all" ||
        data.tasks.some(
          (t) =>
            t.contentId === c.id &&
            t.channelId === channel &&
            t.status !== "cancelled",
        )) &&
      [c.title, c.caption]
        .join(" ")
        .toLocaleLowerCase()
        .includes(query.toLocaleLowerCase()),
  );
  const field = (
    label: string,
    value: string,
    onChangeText: (s: string) => void,
    multiline = false,
  ) => (
    <Field
      p={p}
      label={label}
      value={value}
      onChangeText={onChangeText}
      multiline={multiline}
    />
  );
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: p.bg }}
      edges={["top", "left", "right"]}
    >
      <StatusBar
        barStyle={p.bg === "#111923" ? "light-content" : "dark-content"}
      />
      <View style={{ paddingHorizontal: 18, paddingVertical: 12, gap: 8 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <Image
            source={require("../assets/icon.png")}
            style={{ width: 40, height: 40, borderRadius: 12 }}
            accessible={false}
          />
          <Text
            style={{
              color: p.text,
              fontSize: 23,
              fontWeight: "800",
              flex: 1,
              letterSpacing: -0.6,
            }}
          >
            {t("Content Hub")}
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t("Settings")}
            onPress={() => setTab("settings")}
            style={({ pressed }) => ({
              minHeight: 48,
              minWidth: 48,
              borderRadius: 14,
              alignItems: "center",
              justifyContent: "center",
              opacity: pressed ? 0.65 : 1,
            })}
          >
            <Ionicons name="settings-outline" size={22} color={p.text} />
          </Pressable>
        </View>
        {error && (
          <Text accessibilityRole="alert" style={{ color: p.danger }}>
            {error}
          </Text>
        )}
        {toast && (
          <Text accessibilityLiveRegion="polite" style={{ color: p.accent }}>
            {toast}
          </Text>
        )}
        {progress && <Text style={{ color: p.muted }}>{progress}</Text>}
      </View>
      {studioOpen && (
        <NativeMediaStudio
          p={p}
          contents={data.contents}
          onClose={() => setStudioOpen(false)}
          onImport={() => {
            setStudioOpen(false);
            setTab("import");
          }}
          onSave={async (item) => {
            await persist({
              ...current.current!,
              contents: [...current.current!.contents, item],
            });
            notice(t("Processed copy saved"));
          }}
        />
      )}
      {tab === "library" && (
        <View
          style={{
            flexDirection: "row",
            gap: 10,
            paddingHorizontal: 18,
            paddingBottom: 10,
          }}
        >
          <View style={{ flex: 1 }}>
            <Btn p={p} primary onPress={() => setTab("import")}>
              Import content
            </Btn>
          </View>
          <View style={{ flex: 1 }}>
            <Btn p={p} onPress={() => setStudioOpen(true)}>
              Media studio
            </Btn>
          </View>
        </View>
      )}
      {tab === "library" ? (
        <FlatList
          ref={libraryList}
          data={filtered}
          keyboardShouldPersistTaps="handled"
          keyExtractor={(c) => c.id}
          contentContainerStyle={{
            paddingHorizontal: 18,
            gap: 14,
            paddingBottom: 120,
          }}
          ListHeaderComponent={
            <View style={{ gap: 14, marginBottom: 4 }}>
              <View style={{ gap: 12 }}>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                  }}
                >
                  <View style={{ flex: 1, gap: 3 }}>
                    <Text
                      accessibilityRole="header"
                      style={{
                        color: p.text,
                        fontSize: 24,
                        fontWeight: "700",
                        letterSpacing: -0.5,
                      }}
                    >
                      {t("Library")}
                    </Text>
                    <Text
                      accessibilityLiveRegion="polite"
                      style={{ color: p.muted, fontSize: 13 }}
                    >
                      {filtered.length} {t("items shown")}
                    </Text>
                  </View>
                  <Btn
                    p={p}
                    disabled={!filtered.length && !selecting}
                    onPress={() => {
                      setSelecting(!selecting);
                      setSelectedIds([]);
                    }}
                  >
                    {selecting ? "Cancel selection" : "Select items"}
                  </Btn>
                </View>
                {selecting && (
                  <>
                    <Btn
                      p={p}
                      onPress={() =>
                        setSelectedIds(filtered.map((item) => item.id))
                      }
                    >
                      Select all shown
                    </Btn>
                    <Text style={{ color: p.muted }}>
                      {selectedIds.length} {t("selected")}
                    </Text>
                    <View
                      style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}
                    >
                      <Btn
                        p={p}
                        disabled={busy || !selectedIds.length}
                        onPress={() =>
                          run(async () => {
                            await persist({
                              ...current.current!,
                              contents: current.current!.contents.map((item) =>
                                selectedIds.includes(item.id)
                                  ? {
                                      ...item,
                                      status: "ready" as const,
                                      updatedAt: new Date().toISOString(),
                                      version: item.version + 1,
                                    }
                                  : item,
                              ),
                            });
                            setSelectedIds([]);
                            setSelecting(false);
                          })
                        }
                      >
                        Mark ready
                      </Btn>
                      <Btn
                        p={p}
                        disabled={busy || !selectedIds.length}
                        onPress={() =>
                          run(async () => {
                            await persist({
                              ...current.current!,
                              contents: current.current!.contents.map((item) =>
                                selectedIds.includes(item.id)
                                  ? {
                                      ...item,
                                      status: "draft" as const,
                                      updatedAt: new Date().toISOString(),
                                      version: item.version + 1,
                                    }
                                  : item,
                              ),
                            });
                            setSelectedIds([]);
                            setSelecting(false);
                          })
                        }
                      >
                        Move to drafts
                      </Btn>
                      <Btn
                        p={p}
                        disabled={busy || !selectedIds.length}
                        onPress={() =>
                          run(async () => {
                            await persist({
                              ...current.current!,
                              contents: current.current!.contents.map((item) =>
                                selectedIds.includes(item.id)
                                  ? {
                                      ...item,
                                      status: "archived" as const,
                                      updatedAt: new Date().toISOString(),
                                      version: item.version + 1,
                                    }
                                  : item,
                              ),
                            });
                            setSelectedIds([]);
                            setSelecting(false);
                          })
                        }
                      >
                        Archive
                      </Btn>
                    </View>
                    <Field
                      p={p}
                      label="Folder"
                      value={bulkFolder}
                      maxLength={80}
                      onChangeText={setBulkFolder}
                    />
                    <Btn
                      p={p}
                      disabled={busy || !selectedIds.length}
                      onPress={() =>
                        run(async () => {
                          await persist({
                            ...current.current!,
                            contents: current.current!.contents.map((item) =>
                              selectedIds.includes(item.id)
                                ? {
                                    ...item,
                                    folder: bulkFolder,
                                    updatedAt: new Date().toISOString(),
                                    version: item.version + 1,
                                  }
                                : item,
                            ),
                          });
                          setSelectedIds([]);
                          setSelecting(false);
                        })
                      }
                    >
                      Apply to selection
                    </Btn>
                  </>
                )}
              </View>
              <InboxSources
                library={data}
                p={p}
                busy={busy}
                save={persist}
                execute={run}
                pickMedia={pickMediaLibrary}
                scan={scanSources}
              />
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
              >
                <View style={{ flex: 1 }}>
                  <Field
                    p={p}
                    label={t("Search library")}
                    value={query}
                    onChangeText={setQuery}
                    placeholder={t("Search titles or captions")}
                  />
                </View>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={t("Filters")}
                  accessibilityState={{ expanded: filtersOpen }}
                  onPress={() => setFiltersOpen(true)}
                  style={({ pressed }) => ({
                    width: 48,
                    minHeight: 48,
                    marginTop: 25,
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: 13,
                    borderWidth: 1,
                    borderColor: channel !== "all" ? p.accent : p.border,
                    backgroundColor: channel !== "all" ? p.tint : p.surface,
                    opacity: pressed ? 0.7 : 1,
                  })}
                >
                  <Ionicons name="options-outline" size={21} color={p.accent} />
                  {channel !== "all" && (
                    <View
                      style={{
                        position: "absolute",
                        right: 7,
                        top: 7,
                        width: 6,
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: p.accent,
                      }}
                    />
                  )}
                </Pressable>
              </View>
              <Chips
                p={p}
                horizontal
                value={status}
                onChange={setStatus}
                items={[
                  "all",
                  "ready",
                  "draft",
                  "missing-caption",
                  "unclassified",
                  "published",
                  "archived",
                ].map((id) => ({
                  id,
                  label: (
                    {
                      all: "All",
                      ready: "Ready",
                      draft: "Draft",
                      "missing-caption": "Missing caption",
                      unclassified: "Unclassified",
                      published: "Published",
                      archived: "Archived",
                    } as Record<string, string>
                  )[id],
                }))}
              />
              {(channel !== "all" || query !== "" || status !== "all") && (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    setChannel("all");
                    setStatus("all");
                    setQuery("");
                  }}
                  style={{ minHeight: 48, justifyContent: "center" }}
                >
                  <Text style={{ color: p.accent, fontWeight: "600" }}>
                    {t("Clear filters")}
                    {channel !== "all"
                      ? ` · ${data.channels.find((item) => item.id === channel)?.name ?? t("Channels")}`
                      : ""}
                  </Text>
                </Pressable>
              )}
            </View>
          }
          ListEmptyComponent={
            <Card p={p}>
              <Heading p={p}>
                {t(
                  data.contents.length
                    ? "No matching content"
                    : "Make room for your next idea",
                )}
              </Heading>
              <Text style={{ color: p.muted }}>
                {t(
                  data.contents.length
                    ? "Try another search or clear your filters."
                    : "Import matching videos and captions to build your library.",
                )}
              </Text>
              {data.contents.length > 0 && (
                <Btn
                  primary
                  p={p}
                  onPress={() => {
                    setQuery("");
                    setStatus("all");
                    setChannel("all");
                  }}
                >
                  {t("Clear filters")}
                </Btn>
              )}
            </Card>
          }
          renderItem={({ item: c }) => (
            <Card p={p}>
              {selecting && (
                <Btn
                  p={p}
                  primary={selectedIds.includes(c.id)}
                  onPress={() =>
                    setSelectedIds((ids) =>
                      ids.includes(c.id)
                        ? ids.filter((id) => id !== c.id)
                        : [...ids, c.id],
                    )
                  }
                >
                  {selectedIds.includes(c.id) ? "Selected" : "Select"}
                </Btn>
              )}
              {isManagedMedia(c.thumbnailId) ? (
                <Image
                  source={{ uri: c.thumbnailId }}
                  accessibilityLabel={c.title}
                  style={{
                    width: "100%",
                    aspectRatio: 16 / 9,
                    borderRadius: 12,
                  }}
                  resizeMode="cover"
                />
              ) : (
                <View
                  style={{
                    aspectRatio: 16 / 9,
                    backgroundColor: p.tint,
                    borderRadius: 12,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text style={{ color: p.accent }}>
                    {t("Preview unavailable")}
                  </Text>
                </View>
              )}
              <Text
                accessibilityRole="header"
                numberOfLines={2}
                style={{
                  color: p.text,
                  fontSize: 17,
                  fontWeight: "700",
                  lineHeight: 23,
                }}
              >
                {c.title}
              </Text>
              <Text style={{ color: p.muted }}>
                {contentAssets(c).length > 1
                  ? `${contentAssets(c).length} photos`
                  : /\.(mp4|mov)$/i.test(c.sourceFileName)
                    ? "Video"
                    : "Photo"}{" "}
                · {t(c.status)} ·{" "}
                {data.tasks
                  .filter(
                    (t) => t.contentId === c.id && t.status !== "cancelled",
                  )
                  .map(
                    (t) =>
                      data.channels.find((ch) => ch.id === t.channelId)?.name,
                  )
                  .join(", ") || t("Unclassified")}
              </Text>
              {c.caption.trim() ? (
                <Text style={{ color: p.muted }} numberOfLines={2}>
                  {c.caption}
                </Text>
              ) : (
                <Text style={{ color: p.muted, fontSize: 13 }}>
                  {t("Missing caption")}
                </Text>
              )}
              <Btn p={p} primary onPress={() => share(c)}>
                {t("Copy & share")}
              </Btn>
              <View style={{ flexDirection: "row", gap: 8 }}>
                <View style={{ flex: 1 }}>
                  <Btn
                    p={p}
                    disabled={!c.caption.trim()}
                    onPress={() => void copy(c)}
                  >
                    {t("Copy caption")}
                  </Btn>
                </View>
                <View style={{ flex: 1 }}>
                  <Btn p={p} onPress={() => edit(c)}>
                    {t("Details")}
                  </Btn>
                </View>
              </View>
            </Card>
          )}
        />
      ) : (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            paddingHorizontal: 20,
            gap: 18,
            paddingBottom: 120,
          }}
        >
          {tab === "import" && (
            <>
              <Card p={p}>
                <Heading p={p}>{t("Bring files together")}</Heading>
                <Text style={{ color: p.muted }}>
                  {t(
                    "MP4, DOCX, TXT, JPG, PNG and ZIP. Matching filenames are paired automatically; ambiguous matches need your review.",
                  )}
                </Text>
                <Btn primary p={p} disabled={busy} onPress={() => pickFiles()}>
                  {t("Select files")}
                </Btn>
                <Btn p={p} disabled={busy} onPress={() => pickFiles(true)}>
                  {t("Select folder")}
                </Btn>
              </Card>
              {reviews.map((r, i) => (
                <Card p={p} key={r.key}>
                  <Heading p={p}>{r.key}</Heading>
                  <Text style={{ color: p.muted }}>
                    {r.state} ?{" "}
                    {r.carousel ? `${r.media.length} photos ? ` : ""}
                    {
                      classifyChannel(data.channels, {
                        path: r.media[0]?.name ?? r.key,
                        text: r.caption,
                      }).reason
                    }
                  </Text>
                  <Btn
                    p={p}
                    onPress={() => changeReview(i, { selected: !r.selected })}
                  >
                    {t(r.selected ? "✓ Selected" : "Select item")}
                  </Btn>
                  <Heading p={p}>{t("Media")}</Heading>
                  <Chips
                    p={p}
                    items={r.media.map((f) => ({ id: f.name, label: f.name }))}
                    value={r.mediaName}
                    onChange={(v) => changeReview(i, { mediaName: v })}
                  />
                  <Heading p={p}>{t("Caption document")}</Heading>
                  <Chips
                    p={p}
                    items={r.documents.map((f) => ({
                      id: f.name,
                      label: f.name,
                    }))}
                    value={r.documentName}
                    onChange={(v) => {
                      changeReview(i, { documentName: v });
                      const f = r.documents.find((f) => f.name === v);
                      if (f)
                        void readDocument(f)
                          .then((caption) =>
                            changeReview(i, { caption, error: "" }),
                          )
                          .catch((e) => changeReview(i, { error: eText(e) }));
                    }}
                  />
                  {field(
                    "Caption",
                    r.caption,
                    (s) => changeReview(i, { caption: s }),
                    true,
                  )}
                  <Chips
                    p={p}
                    items={[
                      { id: "", label: "No channel" },
                      ...data.channels.map((c) => ({
                        id: c.id,
                        label: c.name,
                      })),
                    ]}
                    value={r.channelId}
                    onChange={(v) => changeReview(i, { channelId: v })}
                  />
                  {r.error && (
                    <Text style={{ color: p.danger }}>{r.error}</Text>
                  )}
                </Card>
              ))}
              {!!reviews.length && (
                <Btn primary p={p} disabled={busy} onPress={commitImport}>
                  {t(busy ? "Importing…" : "Save selected content")}
                </Btn>
              )}
            </>
          )}
          {tab === "queue" && (
            <>
              {data.tasks
                .filter((t) => t.status !== "cancelled")
                .sort((a, b) =>
                  (a.scheduledAt ?? "").localeCompare(b.scheduledAt ?? ""),
                )
                .map((task) => {
                  const c = data.contents.find((c) => c.id === task.contentId)!,
                    ch = data.channels.find((ch) => ch.id === task.channelId)!;
                  return (
                    <Card p={p} key={task.id}>
                      <Heading p={p}>{c.title}</Heading>
                      <Text style={{ color: p.muted }}>
                        {ch.name} · {task.status}
                      </Text>
                      {task.scheduledAt && (
                        <Text style={{ color: p.text }}>
                          {new Intl.DateTimeFormat(undefined, {
                            dateStyle: "medium",
                            timeStyle: "short",
                          }).format(new Date(task.scheduledAt))}
                        </Text>
                      )}
                      <Btn p={p} primary onPress={() => share(c, task.id)}>
                        {t("Copy caption & share media")}
                      </Btn>
                      <Btn
                        p={p}
                        onPress={() =>
                          void Linking.openURL(
                            ch.profileUrl ||
                              {
                                TikTok: "https://www.tiktok.com/",
                                YouTube: "https://www.youtube.com/",
                                Instagram: "https://www.instagram.com/",
                                Other: "https://www.tiktok.com/",
                              }[ch.platform],
                          )
                        }
                      >
                        {t("Open")}
                        {ch.platform}
                      </Btn>
                      {task.status !== "published" && (
                        <Btn
                          p={p}
                          onPress={() =>
                            Alert.alert(
                              "Confirm publication",
                              `Did you post “${c.title}” to ${ch.name}?`,
                              [
                                { text: "Not yet", style: "cancel" },
                                {
                                  text: "Yes, add to history",
                                  onPress: () =>
                                    setEditor({
                                      kind: "publish",
                                      task,
                                      url: "",
                                    }),
                                },
                              ],
                            )
                          }
                        >
                          {t("Mark as published")}
                        </Btn>
                      )}
                      <Btn p={p} onPress={() => edit(c)}>
                        {t("Edit / schedule")}
                      </Btn>
                    </Card>
                  );
                })}
              {!data.tasks.length && (
                <Text style={{ color: p.muted }}>
                  {t("Assign channels in content details to start your queue.")}
                </Text>
              )}
            </>
          )}
          {tab === "channels" && (
            <>
              <Btn
                p={p}
                primary
                onPress={() =>
                  setEditor({
                    kind: "channel",
                    name: "",
                    username: "",
                    platform: "TikTok",
                    profileUrl: "",
                  })
                }
              >
                {t("Add channel")}
              </Btn>
              {data.channels.map((c) => (
                <Card p={p} key={c.id}>
                  <Heading p={p}>{c.name}</Heading>
                  <Text style={{ color: p.muted }}>
                    {c.username} · {c.platform}
                  </Text>
                  <Btn
                    p={p}
                    onPress={() =>
                      setEditor({
                        kind: "channel",
                        channel: c,
                        name: c.name,
                        username: c.username,
                        platform: c.platform,
                        profileUrl: c.profileUrl,
                      })
                    }
                  >
                    {t("Edit channel")}
                  </Btn>
                  <Btn
                    p={p}
                    danger
                    onPress={() =>
                      Alert.alert(
                        "Delete channel?",
                        "Its publishing tasks will also be removed.",
                        [
                          { text: "Cancel" },
                          {
                            text: "Delete",
                            style: "destructive",
                            onPress: () =>
                              void run(() =>
                                persist({
                                  ...current.current!,
                                  channels: current.current!.channels.filter(
                                    (ch) => ch.id !== c.id,
                                  ),
                                  tasks: current.current!.tasks.filter(
                                    (t) => t.channelId !== c.id,
                                  ),
                                }),
                              ),
                          },
                        ],
                      )
                    }
                  >
                    {t("Delete")}
                  </Btn>
                </Card>
              ))}
            </>
          )}
          {tab === "settings" && (
            <>
              <Card p={p}>
                <Heading p={p}>{t("Appearance")}</Heading>
                <Chips
                  p={p}
                  value={p.theme}
                  onChange={p.setTheme}
                  items={[
                    { id: "system", label: "System" },
                    { id: "light", label: "Light" },
                    { id: "dark", label: "Dark" },
                  ]}
                />
                <Heading p={p}>{t("Language")}</Heading>
                <Chips
                  p={p}
                  value={p.language}
                  onChange={p.setLanguage}
                  items={[
                    { id: "en", label: "English" },
                    { id: "vi", label: "Tiếng Việt" },
                  ]}
                />
              </Card>
              <Card p={p}>
                <Heading p={p}>{t("Complete library backup")}</Heading>
                <Text style={{ color: p.muted }}>
                  {t(
                    "Stream media, captions, channels and publishing history into one ZIP. Backups are not encrypted. Limits: 1 GB media, 250 MB per file, 499 files, 10 MB metadata.",
                  )}
                </Text>
                <Btn p={p} disabled={busy} onPress={exportCompleteBackup}>
                  {t("Share complete backup")}
                </Btn>
                <Btn p={p} disabled={busy} onPress={restoreCompleteBackup}>
                  {t("Restore complete backup")}
                </Btn>
                <Text style={{ color: p.muted }}>
                  {t(
                    "Restores verify every media file before saving. Reconnect source folders on this device after restoring.",
                  )}
                </Text>
              </Card>
              <Card p={p}>
                <Heading p={p}>{t("Your local workspace")}</Heading>
                <Text style={{ color: p.muted }}>
                  {t(
                    "Documents are parsed on this device. Managed media lives in app storage. Uninstalling removes local data; keep original media and metadata backups.",
                  )}
                </Text>
                <Btn p={p} onPress={exportMetadata}>
                  {t("Export metadata backup")}
                </Btn>
                <Btn
                  p={p}
                  onPress={() =>
                    Alert.alert(
                      "Replace metadata?",
                      "Keep a backup first. Media files need relinking if transferred from another device.",
                      [
                        { text: "Cancel" },
                        {
                          text: "Choose JSON",
                          onPress: () =>
                            void run(async () => {
                              const result =
                                await DocumentPicker.getDocumentAsync({
                                  type: "application/json",
                                });
                              if (result.canceled) return;
                              const f = new File(result.assets[0].uri);
                              if (f.size > 50000000)
                                throw Error("Metadata exceeds 50 MB.");
                              await persist(
                                validateLibrary(JSON.parse(await f.text())),
                              );
                              notice("Metadata restored");
                            }),
                        },
                      ],
                    )
                  }
                >
                  {t("Restore metadata backup")}
                </Btn>
                <Btn p={p} onPress={updateReminders}>
                  {t("Refresh publishing reminders")}
                </Btn>
                <Btn
                  p={p}
                  onPress={() =>
                    void run(async () => {
                      const directory = new Directory(Paths.document, "media");
                      if (!directory.exists) {
                        notice("No unused files");
                        return;
                      }
                      const refs = new Set(
                        current.current!.contents.flatMap((c) => [
                          ...contentAssets(c).map((a) => a.id),
                          c.thumbnailId,
                        ]),
                      );
                      let count = 0;
                      for (const f of directory.list())
                        if (f instanceof File && !refs.has(f.uri)) {
                          f.delete();
                          count++;
                        }
                      notice(`${count} unused files removed`);
                    })
                  }
                >
                  {t("Clean unused media")}
                </Btn>
              </Card>
              <Heading p={p}>{t("Caption templates")}</Heading>
              <Btn
                p={p}
                onPress={() =>
                  setEditor({ kind: "template", name: "", text: "" })
                }
              >
                {t("Add template")}
              </Btn>
              {data.templates.map((template) => (
                <Card p={p} key={template.id}>
                  <Heading p={p}>{template.name}</Heading>
                  <Text style={{ color: p.muted }}>{template.text}</Text>
                  <Btn
                    p={p}
                    onPress={() =>
                      setEditor({
                        kind: "template",
                        id: template.id,
                        name: template.name,
                        text: template.text,
                      })
                    }
                  >
                    {t("Edit template")}
                  </Btn>
                </Card>
              ))}
            </>
          )}
        </ScrollView>
      )}
      <BottomNav
        p={p}
        items={[
          { id: "library", label: "Smart Inbox", icon: "albums-outline" },
          { id: "import", label: "Import", icon: "add-circle-outline" },
          { id: "queue", label: "Queue", icon: "calendar-outline" },
          { id: "channels", label: "Channels", icon: "people-outline" },
          { id: "settings", label: "Settings", icon: "settings-outline" },
        ]}
        value={tab}
        onChange={(v) => {
          if (v === "library" && tab === "library")
            libraryList.current?.scrollToOffset({ offset: 0, animated: false });
          else setTab(v as Tab);
        }}
      />
      {filtersOpen && (
        <Sheet p={p} title="Filters" onClose={() => setFiltersOpen(false)}>
          <Heading p={p}>{t("Channels")}</Heading>
          <Chips
            p={p}
            value={channel}
            onChange={setChannel}
            items={[
              { id: "all", label: "All channels" },
              ...data.channels.map((item) => ({
                id: item.id,
                label: item.name,
              })),
            ]}
          />
          <Btn p={p} primary onPress={() => setFiltersOpen(false)}>
            Show results
          </Btn>
          <Btn
            p={p}
            onPress={() => {
              setChannel("all");
              setStatus("all");
              setQuery("");
            }}
          >
            Clear filters
          </Btn>
        </Sheet>
      )}
      {editor && (
        <Sheet
          p={p}
          title={t(
            editor.kind === "content"
              ? "Content details"
              : editor.kind === "channel"
                ? "Channel details"
                : editor.kind === "publish"
                  ? "Publication details"
                  : "Caption template",
          )}
          onClose={() => !busy && setEditor(null)}
        >
          {error && (
            <Text accessibilityRole="alert" style={{ color: p.danger }}>
              {error}
            </Text>
          )}
          {editor.kind === "content" && (
            <>
              {editor.content.assets.length > 0 &&
              editor.content.assets.every((a) =>
                a.mimeType.startsWith("image/"),
              ) ? null : isManagedMedia(editor.content.mediaAssetId) &&
                new File(editor.content.mediaAssetId).exists ? (
                /\.(mp4|mov)$/i.test(editor.content.sourceFileName) ? (
                  <VideoPreview
                    key={editor.content.mediaAssetId}
                    uri={editor.content.mediaAssetId}
                    p={p}
                  />
                ) : (
                  <Image
                    source={{ uri: editor.content.mediaAssetId }}
                    style={{ height: 220, width: "100%", borderRadius: 14 }}
                  />
                )
              ) : (
                <Text style={{ color: p.muted }}>
                  {t("Media unavailable. Relink your original file.")}
                </Text>
              )}
              <NativeCarousel
                content={editor.content}
                p={p}
                change={(content) => setEditor({ ...editor, content })}
                replace={(id) => void replacePhoto(id)}
                busy={busy}
              />
              {!!editor.content.originalCaptionText && (
                <Card p={p}>
                  <Heading p={p}>Original caption document</Heading>
                  <Text selectable style={{ color: p.muted }}>
                    {editor.content.originalCaptionText}
                  </Text>
                </Card>
              )}
              {field("Title", editor.title, (title) =>
                setEditor({ ...editor, title }),
              )}
              {field(
                "Caption",
                editor.caption,
                (caption) => setEditor({ ...editor, caption }),
                true,
              )}
              {field("Folder", editor.content.folder, (folder) =>
                setEditor({
                  ...editor,
                  content: { ...editor.content, folder },
                }),
              )}
              {field("Tags", editor.content.tags.join(", "), (tags) =>
                setEditor({
                  ...editor,
                  content: {
                    ...editor.content,
                    tags: tags
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  },
                }),
              )}
              {field("Attribution", editor.content.attribution, (attribution) =>
                setEditor({
                  ...editor,
                  content: { ...editor.content, attribution },
                }),
              )}
              {field("Source URL", editor.content.sourceUrl, (sourceUrl) =>
                setEditor({
                  ...editor,
                  content: { ...editor.content, sourceUrl },
                }),
              )}
              {field("License", editor.content.license, (license) =>
                setEditor({
                  ...editor,
                  content: { ...editor.content, license },
                }),
              )}
              <Heading p={p}>Status</Heading>
              <Chips
                p={p}
                value={editor.content.status}
                items={["draft", "ready", "archived"].map((id) => ({
                  id,
                  label: id,
                }))}
                onChange={(status) =>
                  setEditor({
                    ...editor,
                    content: {
                      ...editor.content,
                      status: status as ContentItem["status"],
                    },
                  })
                }
              />
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                {[
                  ["Caption only", parseCaption(editor.caption).caption],
                  ["Hashtags", editor.content.hashtags.join(" ")],
                  ["Creator credit", editor.content.attribution],
                  ["Source URL", editor.content.sourceUrl],
                ]
                  .filter(([, value]) => value)
                  .map(([label, value]) => (
                    <Btn
                      key={label}
                      p={p}
                      onPress={() =>
                        run(async () => {
                          await Clipboard.setStringAsync(value);
                          notice(t("Copied"));
                        })
                      }
                    >{`${t("Copy")} ${t(label)}`}</Btn>
                  ))}
              </View>
              {editor.content.sourceFileName.toLowerCase().endsWith(".mp4") && (
                <NativeMediaInspector uri={editor.content.mediaAssetId} p={p} />
              )}
              <Heading p={p}>{t("Target channels")}</Heading>
              {data.channels.map((c) => (
                <Btn
                  p={p}
                  key={c.id}
                  onPress={() =>
                    setEditor({
                      ...editor,
                      targets: editor.targets.includes(c.id)
                        ? editor.targets.filter((id) => id !== c.id)
                        : [...editor.targets, c.id],
                    })
                  }
                >
                  {editor.targets.includes(c.id) ? "✓ " : ""}
                  {c.name}
                </Btn>
              ))}
              {field(
                "Schedule (e.g. 2026-12-05T10:00)",
                editor.schedule,
                (schedule) => setEditor({ ...editor, schedule }),
              )}
              <Text style={{ color: p.muted }}>
                {t("Scheduling prepares your queue; posting stays manual.")}
              </Text>
              <Heading p={p}>{t("Use a caption template")}</Heading>
              {data.templates.map((t) => (
                <Btn
                  p={p}
                  key={t.id}
                  onPress={() =>
                    setEditor({
                      ...editor,
                      caption: [editor.caption, t.text]
                        .filter(Boolean)
                        .join("\n\n"),
                    })
                  }
                >
                  {t.name}
                </Btn>
              ))}
              <Btn p={p} onPress={() => relink(editor.content)}>
                {t("Relink media")}
              </Btn>
              <Btn danger p={p} onPress={() => deleteContent(editor.content)}>
                {t("Delete content")}
              </Btn>
            </>
          )}
          {editor.kind === "channel" && (
            <>
              {field(
                "Folder mappings (one path per line)",
                editor.channel?.folderMappings.join("\n") ?? "",
                (value) =>
                  setEditor({
                    ...editor,
                    channel: channelSchema.parse({
                      ...editor.channel,
                      id: editor.channel?.id ?? Crypto.randomUUID(),
                      name: editor.name || "New channel",
                      username: editor.username,
                      platform: editor.platform,
                      folderMappings: value.split("\n").filter(Boolean),
                    }),
                  }),
                true,
              )}
              {field(
                "Classification keywords (comma separated)",
                editor.channel?.keywords.join(", ") ?? "",
                (value) =>
                  setEditor({
                    ...editor,
                    channel: channelSchema.parse({
                      ...editor.channel,
                      id: editor.channel?.id ?? Crypto.randomUUID(),
                      name: editor.name || "New channel",
                      username: editor.username,
                      platform: editor.platform,
                      keywords: value
                        .split(",")
                        .map((v) => v.trim())
                        .filter(Boolean),
                    }),
                  }),
              )}
              {field(
                "Category",
                editor.category ?? editor.channel?.category ?? "",
                (category) => setEditor({ ...editor, category }),
              )}
              {field(
                "Publishing notes",
                editor.notes ?? editor.channel?.notes ?? "",
                (notes) => setEditor({ ...editor, notes }),
                true,
              )}
              <Chips
                p={p}
                value={editor.language ?? editor.channel?.language ?? "en"}
                items={[
                  { id: "en", label: "English" },
                  { id: "vi", label: "Tiếng Việt" },
                  { id: "other", label: "Other" },
                ]}
                onChange={(language) =>
                  setEditor({
                    ...editor,
                    language: language as Channel["language"],
                  })
                }
              />
              {field("Channel name", editor.name, (name) =>
                setEditor({ ...editor, name }),
              )}
              {field("Username", editor.username, (username) =>
                setEditor({ ...editor, username }),
              )}
              {field("Profile URL", editor.profileUrl, (profileUrl) =>
                setEditor({ ...editor, profileUrl }),
              )}
              <Chips
                p={p}
                items={["TikTok", "YouTube", "Instagram", "Other"].map(
                  (id) => ({ id, label: id }),
                )}
                value={editor.platform}
                onChange={(platform) =>
                  setEditor({
                    ...editor,
                    platform: platform as Channel["platform"],
                  })
                }
              />
            </>
          )}
          {editor.kind === "publish" && (
            <>
              <Text style={{ color: p.text }}>
                {t("You confirmed that this post is live on")}{" "}
                {
                  data.channels.find((c) => c.id === editor.task.channelId)
                    ?.name
                }
                .
              </Text>
              {field("Published URL (optional)", editor.url, (url) =>
                setEditor({ ...editor, url }),
              )}
            </>
          )}
          {editor.kind === "template" && (
            <>
              {field("Template name", editor.name, (name) =>
                setEditor({ ...editor, name }),
              )}
              {field(
                "Template text",
                editor.text,
                (text) => setEditor({ ...editor, text }),
                true,
              )}
            </>
          )}
          <Btn primary p={p} disabled={busy} onPress={saveEditor}>
            {t(busy ? "Saving…" : "Save changes")}
          </Btn>
        </Sheet>
      )}
    </SafeAreaView>
  );
}
