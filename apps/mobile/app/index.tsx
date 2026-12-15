import {
  SettingsOverview,
  type SettingsSection,
} from "../src/settings-overview";
import {
  ContentHubScreen,
  type NodeBinding,
  type Intent,
} from "../src/content-hub-ui";
import { expoAdapters } from "../src/content-hub-ui/expoAdapters";
import { PreparedHomeQueues } from "../src/prepared-home-queues";
import { homeScheduleLabel } from "../src/home-time";
import { PublishingScreen } from "../src/publishing-screen";
import { StitchActionSheet } from "../src/stitch-action-sheet";
import { LibraryToolbar } from "../src/library-toolbar";
import { StitchTopBar } from "../src/stitch";
import { NativeMediaInspector } from "../src/media-inspector";
import { createNativeBackup, prepareNativeBackup } from "../src/backup";
import { BottomNav } from "../src/bottom-nav";
import {
  QuickActionsSheet,
  type QuickAction,
} from "../src/quick-actions-sheet";
import Ionicons from "@expo/vector-icons/Ionicons";
import { NativeMediaStudio } from "../src/media-studio";
import { LibraryContentCard } from "../src/library-content-card";
import { CreatorWorkspaceHome } from "../src/creator-workspace-home";
import { LibraryPreview } from "../src/library-preview";
import { LibraryFilterSheet } from "../src/library-filter-sheet";
import { PublishingOptions } from "../src/publishing-options";
import { AppToast, useAppToast } from "../src/app-toast";
import { AdBanner, AdPrivacy } from "../src/ad-banner";
import { DetailsSection } from "../src/details-section";
import { processedVideo } from "../src/processed-video";
import { removeLibraryItems } from "../src/library-deletion";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  AppState,
  AccessibilityInfo,
  BackHandler,
  findNodeHandle,
  Keyboard,
  Platform,
  Alert,
  FlatList,
  Image,
  Linking,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSafeAreaInsets } from "react-native-safe-area-context";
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
type Tab =
  | "home"
  | "library"
  | "import"
  | "inbox"
  | "sources"
  | "queue"
  | "channels"
  | "settings";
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
const homeStaticTextIds = new Set([
  "HomeWorkspace/header.1.2.1",
  "HomeWorkspace/header.1.2.2",
  "HomeWorkspace/header.2.1.1",
  "HomeWorkspace/inbox-summary-heading",
  "HomeWorkspace/main.2.1.2.1",
  "HomeWorkspace/main.2.2.1.2",
  "HomeWorkspace/main.2.2.2.2",
  "HomeWorkspace/main.2.2.3.2",
  "HomeWorkspace/ready-pkg-heading",
  "HomeWorkspace/main.3.2.2.1.1",
  "HomeWorkspace/main.3.2.2.2.2",
  "HomeWorkspace/queues-heading",
  "HomeWorkspace/main.4.1.2.1",
  "HomeWorkspace/tools-heading",
  "HomeWorkspace/main.5.2.1.2",
  "HomeWorkspace/main.5.2.2.2",
  "HomeWorkspace/nav.1.2",
  "HomeWorkspace/nav.2.2",
  "HomeWorkspace/nav.4.2",
  "HomeWorkspace/nav.5.2",
  "HomeWorkspace/qa-title",
  "HomeWorkspace/quick-actions-sheet.2.3.1.2",
  "HomeWorkspace/quick-actions-sheet.2.3.3.2",
  "HomeWorkspace/quick-actions-sheet.2.3.4.2",
  "HomeWorkspace/quick-actions-sheet.2.3.5.2",
]);
export default function ContentApp() {
  const quick = useLocalSearchParams<{
    quick?: string;
  }>();
  const p = usePalette("#00685f"),
    [data, setData] = useState<Library | null>(null),
    [tab, setTab] = useState<Tab>("home"),
    [inboxOrigin, setInboxOrigin] = useState<Tab>("home"),
    [query, setQuery] = useState(""),
    [inboxQuery, setInboxQuery] = useState(""),
    [inboxStatus, setInboxStatus] = useState("all"),
    [status, setStatus] = useState("all"),
    [channel, setChannel] = useState("all"),
    [reviews, setReviews] = useState<Review[]>([]),
    [editor, setEditor] = useState<Editor | null>(null),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [progress, setProgress] = useState(""),
    [studioOpen, setStudioOpen] = useState(false),
    [studioScreen, setStudioScreen] = useState<"MediaTools" | "LosslessVideoEditor" | "VideoReexport" | "CompressConvert">("MediaTools"),
    [studioContentId, setStudioContentId] = useState<string | undefined>(undefined),
    [quickActionsOpen, setQuickActionsOpen] = useState(false);
  const safeInsets = useSafeAreaInsets();
  const [selecting, setSelecting] = useState(false),
    [selectedIds, setSelectedIds] = useState<string[]>([]),
    [bulkFolder, setBulkFolder] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [inboxOpen, setInboxOpen] = useState(false);
  const [libraryGrid, setLibraryGrid] = useState(true);
  const [libraryWidth, setLibraryWidth] = useState(320);
  const [preparedOverlay, setPreparedOverlay] = useState<string | null>(null);
  const [mediaCategory, setMediaCategory] = useState("all");
  const [settingsPanel, setSettingsPanel] = useState<SettingsSection | null>(
    null,
  );
  const [settingsOrigin, setSettingsOrigin] = useState<
    import("react").RefObject<View | null> | undefined
  >(undefined);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [preparedPackageOpen, setPreparedPackageOpen] = useState(false);
  const [preparedCaptionOpen, setPreparedCaptionOpen] = useState(false);
  const [captionFindOpen, setCaptionFindOpen] = useState(false);
  const [captionFind, setCaptionFind] = useState("");
  const [captionReplacement, setCaptionReplacement] = useState("");
  const [captionLanguage, setCaptionLanguage] = useState<"vi" | "en">("vi");
  const [captionHistory, setCaptionHistory] = useState<{
    undo: string[];
    redo: string[];
  }>({ undo: [], redo: [] });
  const switcherButton = useRef<View>(null);
  const [queuePanel, setQueuePanel] = useState("queue");
  const [queueChannel, setQueueChannel] = useState("all");
  const [navHeight, setNavHeight] = useState(84);
  const quickActionButton = useRef<View>(null);
  const openStudio = (screen: "MediaTools" | "LosslessVideoEditor" | "VideoReexport" | "CompressConvert" = "MediaTools", contentId?: string) => {
    setStudioScreen(screen);
    setStudioContentId(contentId);
    setStudioOpen(true);
  };
  const closeQuickActions = () => {
    setQuickActionsOpen(false);
    requestAnimationFrame(() => {
      const node = findNodeHandle(quickActionButton.current);
      if (node) AccessibilityInfo.setAccessibilityFocus(node);
    });
  };
  const runQuickAction = (action: QuickAction) => {
    closeQuickActions();
    if (action === "scan") {
      setInboxOrigin(tab === "inbox" ? "home" : tab);
      setTab("inbox");
      void scanSources();
    } else if (action === "studio") openStudio();
    else setTab(action);
  };
  const { toast, showToast, dismissToast } = useAppToast();
  const filterButton = useRef<View>(null);
  const inboxButton = useRef<View>(null);
  const closeInbox = () => {
    setInboxOpen(false);
    requestAnimationFrame(() => {
      const node = findNodeHandle(inboxButton.current);
      if (node) AccessibilityInfo.setAccessibilityFocus(node);
    });
  };
  const closeFilters = () => {
    setFiltersOpen(false);
    requestAnimationFrame(() => {
      const node = findNodeHandle(filterButton.current);
      if (node) AccessibilityInfo.setAccessibilityFocus(node);
    });
  };
  useEffect(() => {
    setSelectedIds([]);
    setSelecting(false);
  }, [tab, query, inboxQuery]);
  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        if (captionFindOpen) {
          setCaptionFindOpen(false);
          return true;
        }
        if (preparedCaptionOpen) {
          setPreparedCaptionOpen(false);
          return true;
        }
        if (preparedPackageOpen) {
          closePreparedPackage();
          return true;
        }
        if (selecting) {
          setSelecting(false);
          setSelectedIds([]);
          return true;
        }
        if (tab === "sources") {
          setTab("inbox");
          return true;
        }
        if (tab === "inbox") {
          setTab(inboxOrigin);
          return true;
        }
        if (tab !== "home") {
          setTab("home");
          return true;
        }
        return false;
      },
    );
    return () => subscription.remove();
  }, [
    tab,
    selecting,
    inboxOrigin,
    preparedPackageOpen,
    preparedCaptionOpen,
    captionFindOpen,
  ]);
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
    showToast(text);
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
    const processed = processedVideo(c);
    const legacyPreset =
      processed && /\((remux|compact|compatible)\)$/.exec(c.title)?.[1];
    setEditor({
      kind: "content",
      content: legacyPreset
        ? { ...c, classificationReason: `Media studio: ${legacyPreset}` }
        : c,
      title: processed
        ? `${processed.title.slice(0, 170)} (${processed.quality})`
        : c.title,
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
    setPreparedCaptionOpen(false);
    setPreparedPackageOpen(true);
  }
  function openPreparedPackage(c: ContentItem) {
    edit(c);
    setCaptionHistory({ undo: [], redo: [] });
    setPreparedCaptionOpen(false);
    setPreparedPackageOpen(true);
  }
  function updateCaptionDraft(nextCaption: string) {
    if (editor?.kind !== "content" || editor.caption === nextCaption) return;
    const previousCaption = editor.caption;
    setCaptionHistory((history) => ({
      undo: [...history.undo, previousCaption].slice(-50),
      redo: [],
    }));
    setEditor((currentEditor) => {
      return currentEditor?.kind === "content"
        ? { ...currentEditor, caption: nextCaption }
        : currentEditor;
    });
  }
  function closePreparedPackage() {
    if (editor?.kind === "content") {
      const original = data?.contents.find(
        (content) => content.id === editor.content.id,
      );
      const originalTaskState = current.current!.tasks.filter(
        (task) => task.contentId === editor.content.id && task.status !== "cancelled",
      );
      const contentFields = (content: ContentItem) => JSON.stringify({
        folder: content.folder,
        tags: content.tags,
        attribution: content.attribution,
        sourceUrl: content.sourceUrl,
        license: content.license,
        status: content.status,
      });
      if (
        original &&
        (editor.caption !== original.caption ||
          editor.title !== original.title ||
          contentFields(editor.content) !== contentFields(original) ||
          JSON.stringify([...editor.targets].sort()) !== JSON.stringify(originalTaskState.map((task) => task.channelId).sort()) ||
          editor.schedule !== (originalTaskState.find((task) => task.status === "scheduled")?.scheduledAt ?? ""))
      ) {
        Alert.alert(
          "Discard unsaved changes?",
          "Your caption and title edits have not been saved.",
          [
            { text: "Keep editing", style: "cancel" },
            {
              text: "Discard",
              style: "destructive",
              onPress: () => {
                setPreparedPackageOpen(false);
                setEditor(null);
              },
            },
          ],
        );
        return;
      }
    }
    setPreparedPackageOpen(false);
    setEditor(null);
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
      const caption = fullCaption(c);
      if (caption.trim()) await Clipboard.setStringAsync(caption);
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
      notice(
        caption.trim()
          ? "Caption copied. Confirm publication only after posting."
          : "Video shared. Confirm publication only after posting.",
      );
    });
  }
  function openPublishingAccount(account: Channel, content?: ContentItem) {
    void run(async () => {
      if (content && fullCaption(content).trim()) {
        await Clipboard.setStringAsync(fullCaption(content));
        notice("Caption copied");
      }
      await Linking.openURL(
        account.profileUrl ||
          {
            TikTok: "https://www.tiktok.com/",
            YouTube: "https://www.youtube.com/",
            Instagram: "https://www.instagram.com/",
            Other: "https://www.tiktok.com/",
          }[account.platform],
      );
    });
  }
  function confirmPublishing(
    content: ContentItem,
    task: PublishingTask,
    account: Channel,
  ) {
    Alert.alert(
      t("Confirm publication"),
      p.language === "vi"
        ? "Bạn đã đăng nội dung này lên " + account.name + "?"
        : 'Did you post "' + content.title + '" to ' + account.name + "?",
      [
        { text: t("Not yet"), style: "cancel" },
        {
          text: t("Yes, add to history"),
          onPress: () => setEditor({ kind: "publish", task, url: "" }),
        },
      ],
    );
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
      notice("Inbox scanned");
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
        next.contents = next.contents.some((v) => v.id === c.id)
          ? next.contents.map((v) => (v.id === c.id ? c : v))
          : [...next.contents, c];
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
      setPreparedPackageOpen(false);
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
  function deleteContents(ids: readonly string[]) {
    if (busy || !ids.length) return;
    Alert.alert(
      t("Delete from library?"),
      `${ids.length} ${t("selected")}\n${t("App copies and publishing history will be deleted. Original files in device folders stay untouched.")}`,
      [
        { text: t("Cancel"), style: "cancel" },
        {
          text: t("Delete"),
          style: "destructive",
          onPress: () =>
            void run(async () => {
              const removal = removeLibraryItems(current.current!, ids);
              await persist(removal.library);
              let cleanupFailed = false;
              for (const uri of removal.files)
                if (isManagedMedia(uri)) {
                  try {
                    const f = new File(uri);
                    if (f.exists) f.delete();
                  } catch {
                    cleanupFailed = true;
                  }
                }
              setEditor((previous) =>
                previous?.kind === "content" &&
                ids.includes(previous.content.id)
                  ? null
                  : previous,
              );
              setSelectedIds([]);
              setSelecting(false);
              notice(
                t(
                  cleanupFailed
                    ? "Items removed. Some unused files could not be deleted."
                    : "Deleted from library",
                ),
              );
            }),
        },
      ],
    );
  }
  const deleteContent = (content: ContentItem) => deleteContents([content.id]);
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
      (mediaCategory === "all" ||
        (mediaCategory === "prepared" && c.status === "ready") ||
        (mediaCategory === "videos" &&
          /\.(mp4|mov|mkv|webm)$/i.test(c.sourceFileName)) ||
        (mediaCategory === "photos" &&
          c.assets.length <= 1 &&
          /\.(png|jpe?g|webp|heic)$/i.test(c.sourceFileName)) ||
        (mediaCategory === "carousels" && c.assets.length > 1)) &&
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
      [
        c.title,
        c.sourceFileName,
        c.caption,
        c.attribution,
        ...data.tasks
          .filter(
            (task) => task.contentId === c.id && task.status !== "cancelled",
          )
          .map((task) => {
            const account = data.channels.find(
              (account) => account.id === task.channelId,
            );
            return [account?.name, account?.username].join(" ");
          }),
      ]
        .join(" ")
        .toLocaleLowerCase()
        .includes(query.toLocaleLowerCase()),
  );
  const openTasks = data.tasks
    .filter((task) => task.status === "pending" || task.status === "scheduled")
    .sort((a, b) =>
      (a.scheduledAt ?? "9999").localeCompare(b.scheduledAt ?? "9999"),
    );
  const awaitingCaptionCount = data.contents.filter(
    (item) => !item.caption.trim(),
  ).length;
  const unclassifiedCount = data.contents.filter(
    (item) =>
      !data.tasks.some(
        (task) => task.contentId === item.id && task.status !== "cancelled",
      ),
  ).length;
  const recentItems = [...data.contents]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 3);
  const queueByChannel = data.channels
    .map((channel) => ({
      channel,
      tasks: openTasks.filter((task) => task.channelId === channel.id),
    }))
    .filter((entry) => entry.tasks.length > 0)
    .sort((a, b) => b.tasks.length - a.tasks.length)
    .slice(0, 3);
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
  const nextTask = openTasks.find((task) =>
    data.contents.some((content) => content.id === task.contentId),
  );
  const nextContent = data.contents.find(
    (content) => content.id === nextTask?.contentId,
  );
  const nextChannel = data.channels.find(
    (account) => account.id === nextTask?.channelId,
  );
  const readyCount = data.contents.filter(
    (content) => content.status === "ready",
  ).length;
  const homeBindings: Record<string, NodeBinding> = {
    "HomeWorkspace/main.1": { hidden: true },
    "HomeWorkspace/main.2.2.1.1.2": { text: String(readyCount) },
    "HomeWorkspace/main.2.2.2.1.2": {
      text: String(awaitingCaptionCount),
    },
    "HomeWorkspace/main.2.2.3.1.2": {
      text: String(unclassifiedCount),
    },
    "HomeWorkspace/main.3": { hidden: !nextTask || !nextContent },
    "HomeWorkspace/main.3.1.2": {
      text: nextTask?.scheduledAt
        ? homeScheduleLabel(nextTask.scheduledAt, p.language)
        : p.t("Ready to share"),
    },
    "HomeWorkspace/main.3.2.1.1": {
      ...(nextContent?.thumbnailId &&
      isManagedMedia(nextContent.thumbnailId) &&
      new File(nextContent.thumbnailId).exists
        ? { image: { uri: nextContent.thumbnailId } }
        : {}),
      label: nextContent?.title ?? p.t("Next up to publish"),
    },
    "HomeWorkspace/main.3.2.1.2.1.1": {
      text: nextContent?.title ?? "",
    },
    "HomeWorkspace/main.3.2.1.2.1.2": {
      text: nextContent
        ? nextContent.assets.length > 1
          ? `${nextContent.assets.length} ${p.t("slides")}`
          : /\.(mp4|mov|mkv|webm)$/i.test(nextContent.sourceFileName)
            ? p.t("Video")
            : p.t("Media")
        : "",
    },
    "HomeWorkspace/main.3.2.1.2.2": {
      text: nextContent
        ? fullCaption(nextContent).trim() || p.t("Caption not added")
        : "",
    },
    "HomeWorkspace/main.3.2.1.2.3": {
      text: nextChannel
        ? `${nextChannel.username || nextChannel.name} · ${nextTask?.preparedAt ? p.t("Awaiting confirmation") : p.t("Scheduled")}`
        : p.t("No account selected"),
    },
    "HomeWorkspace/main.4.2": {
      render: () => (
        <PreparedHomeQueues
          p={p}
          data={data}
          onOpen={(account) => {
            setQueueChannel(account.id);
            setTab("queue");
          }}
        />
      ),
    },
    "HomeWorkspace/main.5.1.2.1": { text: p.t("Open Media Studio") },
    "HomeWorkspace/main.5.2.3": { hidden: true },
    "HomeWorkspace/main.5.3": { hidden: true },
    "HomeWorkspace/quick-actions-sheet.2.3.2": { hidden: true },
    "HomeWorkspace/quick-actions-sheet.2.3.6": { hidden: true },
    "HomeWorkspace/quick-actions-sheet.2.3.7": { hidden: true },
  };
  const homeActions = new Set([
    "HomeWorkspace/lang-toggle",
    "HomeWorkspace/theme-toggle",
    "HomeWorkspace/main.2.1.2",
    "HomeWorkspace/main.2.2.1",
    "HomeWorkspace/main.2.2.2",
    "HomeWorkspace/main.2.2.3",
    ...(nextContent
      ? ["HomeWorkspace/main.3.2.2.1", "HomeWorkspace/main.3.2.2.2"]
      : []),
    "HomeWorkspace/main.4.1.2",
    "HomeWorkspace/main.5.1.2",
    "HomeWorkspace/main.5.2.1",
    "HomeWorkspace/main.5.2.2",
    "HomeWorkspace/nav.1",
    "HomeWorkspace/nav.2",
    "HomeWorkspace/nav.4",
    "HomeWorkspace/nav.5",
    "HomeWorkspace/quick-actions-btn",
    "HomeWorkspace/quick-actions-sheet.2.3.1",
    "HomeWorkspace/quick-actions-sheet.2.3.3",
    "HomeWorkspace/quick-actions-sheet.2.3.4",
    "HomeWorkspace/quick-actions-sheet.2.3.5",
  ]);
  const onHomeIntent = (intent: Intent) => {
    if (intent.id === "HomeWorkspace/theme-toggle") {
      p.setTheme(p.dark ? "light" : "dark");
      return;
    }
    if (intent.id === "HomeWorkspace/lang-toggle") {
      p.setLanguage(p.language === "vi" ? "en" : "vi");
      return;
    }
    if (intent.id === "HomeWorkspace/quick-actions-btn") {
      setPreparedOverlay("QuickActions");
      return;
    }
    if (
      intent.id === "HomeWorkspace/sheet-scrim" ||
      intent.id === "HomeWorkspace/close-qa"
    ) {
      setPreparedOverlay(null);
      return;
    }
    if (intent.id === "HomeWorkspace/quick-actions-sheet.2.3.1") {
      setPreparedOverlay(null);
      void pickFiles();
      return;
    }
    if (intent.id === "HomeWorkspace/quick-actions-sheet.2.3.3") {
      setPreparedOverlay(null);
      setInboxOrigin("home");
      setTab("inbox");
      void scanSources();
      return;
    }
    if (
      intent.id === "HomeWorkspace/quick-actions-sheet.2.3.4" ||
      intent.id === "HomeWorkspace/quick-actions-sheet.2.3.5" ||
      intent.id === "HomeWorkspace/main.5.2.1" ||
      intent.id === "HomeWorkspace/main.5.2.2"
    ) {
      setPreparedOverlay(null);
      openStudio(intent.id.endsWith(".2.3.4") || intent.id.endsWith(".5.2.1") ? "LosslessVideoEditor" : intent.id.endsWith(".2.3.5") || intent.id.endsWith(".5.2.2") ? "VideoReexport" : "MediaTools");
      return;
    }
    if (intent.id === "HomeWorkspace/main.3.2.2.1" && nextContent) {
      openPreparedPackage(nextContent);
      return;
    }
    if (
      intent.id === "HomeWorkspace/main.4.1.2" ||
      intent.id === "HomeWorkspace/main.3.2.2.2"
    ) {
      setTab("queue");
      return;
    }
    if (
      intent.id === "HomeWorkspace/main.2.1.2" ||
      intent.id === "HomeWorkspace/main.2.2.1" ||
      intent.id === "HomeWorkspace/main.2.2.2" ||
      intent.id === "HomeWorkspace/main.2.2.3"
    ) {
      setInboxOrigin("home");
      setTab("inbox");
      return;
    }
    const tabByAction: Record<string, Tab> = {
      "HomeWorkspace/nav.1": "home",
      "HomeWorkspace/nav.2": "library",
      "HomeWorkspace/nav.4": "queue",
      "HomeWorkspace/nav.5": "channels",
    };
    const targetTab = tabByAction[intent.id];
    if (targetTab) {
      setTab(targetTab);
      return;
    }
    if (intent.id === "HomeWorkspace/main.5.1.2") openStudio("MediaTools");
  };
  const preparedHome: boolean = Boolean(tab === "home");
  const preparedLibraryBindings: Record<string, NodeBinding> = {
    "ContentLibrary/header.1.2.2": {
      text: `${data.contents.reduce((sum, item) => sum + Math.max(1, item.assets.length), 0)} ${t("ASSETS")} · ${data.contents.length} ${t("PACKAGES")}`,
    },
    "ContentLibrary/main": {
      render: () => (
        <FlatList
          key={libraryGrid ? "prepared-grid" : "prepared-list"}
          ref={libraryList}
          onLayout={(event) => setLibraryWidth(event.nativeEvent.layout.width)}
          data={filtered}
          numColumns={libraryGrid ? 2 : 1}
          columnWrapperStyle={libraryGrid ? { gap: 12 } : undefined}
          keyboardShouldPersistTaps="handled"
          keyExtractor={(content) => content.id}
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingTop: 8,
            paddingBottom: 24,
            gap: 12,
          }}
          ListHeaderComponent={
            <View style={{ gap: 12, paddingBottom: 2 }}>
              <LibraryToolbar
                p={p}
                query={query}
                onQueryChange={setQuery}
                category={mediaCategory}
                onCategoryChange={setMediaCategory}
                inboxCount={reviews.length}
                onInbox={() => {
                  setInboxOrigin("library");
                  setTab("inbox");
                }}
                inboxOpen={inboxOpen}
                inboxRef={inboxButton}
                filterRef={filterButton}
                onFilters={() => {
                  Keyboard.dismiss();
                  setFiltersOpen(true);
                }}
              />
              {selecting && (
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 8,
                  }}
                >
                  <Text style={{ flex: 1, color: p.text, fontWeight: "600" }}>
                    {selectedIds.length} {t("selected")}
                  </Text>
                  <Btn
                    p={p}
                    disabled={busy}
                    onPress={() => {
                      setSelectedIds([]);
                      setSelecting(false);
                    }}
                  >
                    Cancel
                  </Btn>
                  <Btn
                    p={p}
                    danger
                    disabled={busy || !selectedIds.length}
                    onPress={() => deleteContents([...selectedIds])}
                  >
                    Delete selected
                  </Btn>
                </View>
              )}
            </View>
          }
          ListEmptyComponent={
            <Text style={{ color: p.muted, paddingVertical: 24 }}>
              {data.contents.length
                ? t("No media matches these filters")
                : t("Your library is empty. Import media to get started.")}
            </Text>
          }
          ListFooterComponent={
            <AdBanner
              p={p}
              active={
                !selecting &&
                !editor &&
                !studioOpen &&
                !filtersOpen &&
                !inboxOpen &&
                preparedOverlay !== "QuickActions" &&
                !toast &&
                !error &&
                !progress
              }
            />
          }
          renderItem={({ item: content }) => (
            <LibraryContentCard
              c={content}
              p={p}
              grid={libraryGrid}
              gridWidth={
                libraryGrid ? Math.max(120, (libraryWidth - 44) / 2) : undefined
              }
              selecting={selecting}
              selected={selectedIds.includes(content.id)}
              channels={data.tasks
                .filter(
                  (task) =>
                    task.contentId === content.id &&
                    task.status !== "cancelled",
                )
                .map(
                  (task) =>
                    data.channels.find(
                      (account) => account.id === task.channelId,
                    )?.username ||
                    data.channels.find(
                      (account) => account.id === task.channelId,
                    )?.name,
                )
                .filter((name): name is string => !!name)}
              onSelect={() =>
                setSelectedIds((ids) =>
                  ids.includes(content.id)
                    ? ids.filter((id) => id !== content.id)
                    : [...ids, content.id],
                )
              }
              onDetails={() => edit(content)}
              onShare={() => void share(content)}
              onDelete={() => deleteContent(content)}
              disabled={busy}
              onStartSelection={() => {
                setSelecting(true);
                setSelectedIds((ids) =>
                  ids.includes(content.id) ? ids : [...ids, content.id],
                );
              }}
            />
          )}
        />
      ),
    },
    "HomeWorkspace/quick-actions-sheet.2.3.2": { hidden: true },
    "HomeWorkspace/quick-actions-sheet.2.3.6": { hidden: true },
    "HomeWorkspace/quick-actions-sheet.2.3.7": { hidden: true },
  };
  const preparedLibraryActions = new Set([
    "ContentLibrary/view-toggle",
    "ContentLibrary/theme-toggle",
    "ContentLibrary/nav.1",
    "ContentLibrary/nav.2",
    "ContentLibrary/nav.3.1",
    "ContentLibrary/nav.4",
    "ContentLibrary/nav.5",
    "HomeWorkspace/quick-actions-sheet.2.3.1",
    "HomeWorkspace/quick-actions-sheet.2.3.3",
    "HomeWorkspace/quick-actions-sheet.2.3.4",
    "HomeWorkspace/quick-actions-sheet.2.3.5",
  ]);
  const onLibraryIntent = (intent: Intent) => {
    if (intent.id === "ContentLibrary/theme-toggle") {
      p.setTheme(p.dark ? "light" : "dark");
      return;
    }
    if (intent.id === "ContentLibrary/view-toggle") {
      setLibraryGrid((value) => !value);
      return;
    }
    if (
      intent.id === "ContentLibrary/nav.3.1" ||
      intent.id === "HomeWorkspace/quick-actions-btn"
    ) {
      setPreparedOverlay("QuickActions");
      return;
    }
    if (
      intent.id === "HomeWorkspace/sheet-scrim" ||
      intent.id === "HomeWorkspace/close-qa"
    ) {
      setPreparedOverlay(null);
      return;
    }
    if (intent.id === "HomeWorkspace/quick-actions-sheet.2.3.1") {
      setPreparedOverlay(null);
      void pickFiles();
      return;
    }
    if (intent.id === "HomeWorkspace/quick-actions-sheet.2.3.3") {
      setPreparedOverlay(null);
      setInboxOrigin("library");
      setTab("inbox");
      void scanSources();
      return;
    }
    if (
      intent.id === "HomeWorkspace/quick-actions-sheet.2.3.4" ||
      intent.id === "HomeWorkspace/quick-actions-sheet.2.3.5"
    ) {
      setPreparedOverlay(null);
      openStudio(intent.id.endsWith(".2.3.4") ? "LosslessVideoEditor" : "VideoReexport");
      return;
    }
    const destinations: Record<string, Tab> = {
      "ContentLibrary/nav.1": "home",
      "ContentLibrary/nav.2": "library",
      "ContentLibrary/nav.4": "queue",
      "ContentLibrary/nav.5": "channels",
    };
    const destination = destinations[intent.id];
    if (destination) setTab(destination);
  };
  const preparedLibraryScreen = (
    <ContentHubScreen
      screen="ContentLibrary"
      theme={p.dark ? "dark" : "light"}
      mode="connected"
      translate={p.t}
      staticTextIds={
        new Set([
          "ContentLibrary/header.1.2.1",
          "ContentLibrary/nav.1.2",
          "ContentLibrary/nav.2.2",
          "ContentLibrary/nav.4.2",
          "ContentLibrary/nav.5.2",
          "HomeWorkspace/qa-title",
          "HomeWorkspace/quick-actions-sheet.2.3.1.2",
          "HomeWorkspace/quick-actions-sheet.2.3.3.2",
          "HomeWorkspace/quick-actions-sheet.2.3.4.2",
          "HomeWorkspace/quick-actions-sheet.2.3.5.2",
        ])
      }
      bindings={preparedLibraryBindings}
      enabledActions={preparedLibraryActions}
      onIntent={onLibraryIntent}
      onThemeChange={(theme) => p.setTheme(theme)}
      insets={{ top: 0, bottom: safeInsets.bottom }}
      adapters={expoAdapters}
      gridCols={libraryGrid ? 2 : 1}
      overlayId={preparedOverlay}
      onOverlayChange={setPreparedOverlay}
    />
  );
  const preparedQueueBindings: Record<string, NodeBinding> = {
    "MultiAccountPublishing/open-switcher": { ref: switcherButton },
    "MultiAccountPublishing/main": {
      render: () => (
        <PublishingScreen
          p={p}
          data={data}
          channel={queueChannel}
          onChannel={setQueueChannel}
          panel={queuePanel}
          onPanel={setQueuePanel}
          busy={busy}
          onCopy={(content) => void copy(content)}
          onShare={(content, task) => void share(content, task.id)}
          onConfirm={confirmPublishing}
          onDetails={edit}
          onOpenAccount={openPublishingAccount}
          footer={
            <AdBanner
              p={p}
              active={
                !editor &&
                !studioOpen &&
                !filtersOpen &&
                !switcherOpen &&
                preparedOverlay !== "QuickActions" &&
                !toast &&
                !error &&
                !progress
              }
            />
          }
        />
      ),
    },
    "HomeWorkspace/quick-actions-sheet.2.3.2": { hidden: true },
    "HomeWorkspace/quick-actions-sheet.2.3.6": { hidden: true },
    "HomeWorkspace/quick-actions-sheet.2.3.7": { hidden: true },
  };
  const preparedQueueActions = new Set([
    "MultiAccountPublishing/open-switcher",
    "MultiAccountPublishing/theme-toggle",
    "MultiAccountPublishing/nav.1",
    "MultiAccountPublishing/nav.2",
    "MultiAccountPublishing/nav.3.1",
    "MultiAccountPublishing/nav.4",
    "MultiAccountPublishing/nav.5",
    "HomeWorkspace/quick-actions-sheet.2.3.1",
    "HomeWorkspace/quick-actions-sheet.2.3.3",
    "HomeWorkspace/quick-actions-sheet.2.3.4",
    "HomeWorkspace/quick-actions-sheet.2.3.5",
  ]);
  const onQueueIntent = (intent: Intent) => {
    if (intent.id === "MultiAccountPublishing/theme-toggle") {
      p.setTheme(p.dark ? "light" : "dark");
      return;
    }
    if (intent.id === "MultiAccountPublishing/open-switcher") {
      setSwitcherOpen(true);
      return;
    }
    if (intent.id === "MultiAccountPublishing/nav.3.1") {
      setPreparedOverlay("QuickActions");
      return;
    }
    if (
      intent.id === "HomeWorkspace/sheet-scrim" ||
      intent.id === "HomeWorkspace/close-qa"
    ) {
      setPreparedOverlay(null);
      return;
    }
    if (intent.id === "HomeWorkspace/quick-actions-sheet.2.3.1") {
      setPreparedOverlay(null);
      void pickFiles();
      return;
    }
    if (intent.id === "HomeWorkspace/quick-actions-sheet.2.3.3") {
      setPreparedOverlay(null);
      setInboxOrigin("queue");
      setTab("inbox");
      void scanSources();
      return;
    }
    if (
      intent.id === "HomeWorkspace/quick-actions-sheet.2.3.4" ||
      intent.id === "HomeWorkspace/quick-actions-sheet.2.3.5"
    ) {
      setPreparedOverlay(null);
      openStudio(intent.id.endsWith(".2.3.4") ? "LosslessVideoEditor" : "VideoReexport");
      return;
    }
    const destinations: Record<string, Tab> = {
      "MultiAccountPublishing/nav.1": "home",
      "MultiAccountPublishing/nav.2": "library",
      "MultiAccountPublishing/nav.4": "queue",
      "MultiAccountPublishing/nav.5": "channels",
    };
    const destination = destinations[intent.id];
    if (destination) setTab(destination);
  };
  const preparedQueueScreen = (
    <ContentHubScreen
      screen="MultiAccountPublishing"
      theme={p.dark ? "dark" : "light"}
      mode="connected"
      translate={p.t}
      staticTextIds={
        new Set([
          "MultiAccountPublishing/header.1.2.1",
          "MultiAccountPublishing/header.1.2.2",
          "MultiAccountPublishing/header.2.1.2",
          "MultiAccountPublishing/nav.1.2",
          "MultiAccountPublishing/nav.2.2",
          "MultiAccountPublishing/nav.4.2",
          "MultiAccountPublishing/nav.5.2",
          "HomeWorkspace/qa-title",
          "HomeWorkspace/quick-actions-sheet.2.3.1.2",
          "HomeWorkspace/quick-actions-sheet.2.3.3.2",
          "HomeWorkspace/quick-actions-sheet.2.3.4.2",
          "HomeWorkspace/quick-actions-sheet.2.3.5.2",
        ])
      }
      bindings={preparedQueueBindings}
      enabledActions={preparedQueueActions}
      onIntent={onQueueIntent}
      onThemeChange={(theme) => p.setTheme(theme)}
      insets={{ top: 0, bottom: safeInsets.bottom }}
      adapters={expoAdapters}
      overlayId={preparedOverlay}
      onOverlayChange={setPreparedOverlay}
    />
  );
  const preparedAccountsBindings: Record<string, NodeBinding> = {
    "AccountsManager/header.1.2.2": {
      text: `${data.channels.length} ${t("CONFIGURED")} · ${t("NO PASSWORDS")}`,
    },
    "AccountsManager/main.1": { hidden: true },
    "AccountsManager/main": {
      render: () => (
        <FlatList
          data={data.channels}
          keyExtractor={(account) => account.id}
          contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 32 }}
          keyboardShouldPersistTaps="handled"
          ListHeaderComponent={
            <View style={{ gap: 10, paddingBottom: 4 }}>
              <Heading p={p}>{t("Managed Creator Accounts")}</Heading>
              <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap" }}>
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
                <Btn p={p} onPress={() => setSwitcherOpen(true)}>
                  {t("Open account profile")}
                </Btn>
              </View>
            </View>
          }
          ListEmptyComponent={
            <Text style={{ color: p.muted }}>
              {t("No accounts added yet.")}
            </Text>
          }
          renderItem={({ item: account }) => {
            const queued = data.tasks.filter(
              (task) =>
                task.channelId === account.id &&
                task.status !== "published" &&
                task.status !== "cancelled",
            ).length;
            return (
              <Card p={p}>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <View
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 22,
                      backgroundColor: p.secondaryContainer,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Text
                      style={{
                        color: p.onSecondaryContainer,
                        fontWeight: "700",
                      }}
                    >
                      {(account.username || account.name)
                        .replace(/^@/, "")
                        .slice(0, 1)
                        .toUpperCase()}
                    </Text>
                  </View>
                  <View style={{ flex: 1, minWidth: 0, gap: 3 }}>
                    <Heading p={p}>{account.name}</Heading>
                    <Text
                      numberOfLines={1}
                      style={{ color: p.muted, fontSize: 12 }}
                    >
                      {account.username} · {account.platform}
                    </Text>
                  </View>
                  {queued > 0 && (
                    <Text style={{ color: p.accent, fontSize: 12 }}>
                      {queued} {t("queued")}
                    </Text>
                  )}
                </View>
                <View
                  style={{ flexDirection: "row", gap: 8, flexWrap: "wrap" }}
                >
                  <Btn
                    p={p}
                    onPress={() =>
                      setEditor({
                        kind: "channel",
                        channel: account,
                        name: account.name,
                        username: account.username,
                        platform: account.platform,
                        profileUrl: account.profileUrl,
                      })
                    }
                  >
                    {t("Edit channel")}
                  </Btn>
                  <Btn p={p} onPress={() => openPublishingAccount(account)}>
                    {t("Open profile")}
                  </Btn>
                  <Btn
                    p={p}
                    danger
                    onPress={() =>
                      Alert.alert(
                        t("Delete channel?"),
                        t("Its publishing tasks will also be removed."),
                        [
                          { text: t("Cancel") },
                          {
                            text: t("Delete"),
                            style: "destructive",
                            onPress: () =>
                              void run(() =>
                                persist({
                                  ...current.current!,
                                  channels: current.current!.channels.filter(
                                    (item) => item.id !== account.id,
                                  ),
                                  tasks: current.current!.tasks.filter(
                                    (task) => task.channelId !== account.id,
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
                </View>
              </Card>
            );
          }}
        />
      ),
    },
    "HomeWorkspace/quick-actions-sheet.2.3.2": { hidden: true },
    "HomeWorkspace/quick-actions-sheet.2.3.6": { hidden: true },
    "HomeWorkspace/quick-actions-sheet.2.3.7": { hidden: true },
  };
  const preparedAccountsActions = new Set([
    "AccountsManager/header.2.1",
    "AccountsManager/theme-toggle",
    "AccountsManager/nav.1",
    "AccountsManager/nav.2",
    "AccountsManager/nav.3.1",
    "AccountsManager/nav.4",
    "AccountsManager/nav.5",
    "HomeWorkspace/quick-actions-sheet.2.3.1",
    "HomeWorkspace/quick-actions-sheet.2.3.3",
    "HomeWorkspace/quick-actions-sheet.2.3.4",
    "HomeWorkspace/quick-actions-sheet.2.3.5",
  ]);
  const onAccountsIntent = (intent: Intent) => {
    if (intent.id === "AccountsManager/theme-toggle") {
      p.setTheme(p.dark ? "light" : "dark");
      return;
    }
    if (intent.id === "AccountsManager/header.2.1") {
      setTab("settings");
      return;
    }
    if (intent.id === "AccountsManager/nav.3.1") {
      setPreparedOverlay("QuickActions");
      return;
    }
    if (
      intent.id === "HomeWorkspace/sheet-scrim" ||
      intent.id === "HomeWorkspace/close-qa"
    ) {
      setPreparedOverlay(null);
      return;
    }
    if (intent.id === "HomeWorkspace/quick-actions-sheet.2.3.1") {
      setPreparedOverlay(null);
      void pickFiles();
      return;
    }
    if (intent.id === "HomeWorkspace/quick-actions-sheet.2.3.3") {
      setPreparedOverlay(null);
      setInboxOrigin("channels");
      setTab("inbox");
      void scanSources();
      return;
    }
    if (
      intent.id === "HomeWorkspace/quick-actions-sheet.2.3.4" ||
      intent.id === "HomeWorkspace/quick-actions-sheet.2.3.5"
    ) {
      setPreparedOverlay(null);
      openStudio(intent.id.endsWith(".2.3.4") ? "LosslessVideoEditor" : "VideoReexport");
      return;
    }
    const destinations: Record<string, Tab> = {
      "AccountsManager/nav.1": "home",
      "AccountsManager/nav.2": "library",
      "AccountsManager/nav.4": "queue",
      "AccountsManager/nav.5": "channels",
    };
    const destination = destinations[intent.id];
    if (destination) setTab(destination);
  };
  const preparedAccountsScreen = (
    <ContentHubScreen
      screen="AccountsManager"
      theme={p.dark ? "dark" : "light"}
      mode="connected"
      translate={p.t}
      staticTextIds={
        new Set([
          "AccountsManager/header.1.2.1",
          "AccountsManager/nav.1.2",
          "AccountsManager/nav.2.2",
          "AccountsManager/nav.4.2",
          "AccountsManager/nav.5.2",
          "HomeWorkspace/qa-title",
          "HomeWorkspace/quick-actions-sheet.2.3.1.2",
          "HomeWorkspace/quick-actions-sheet.2.3.3.2",
          "HomeWorkspace/quick-actions-sheet.2.3.4.2",
          "HomeWorkspace/quick-actions-sheet.2.3.5.2",
        ])
      }
      bindings={preparedAccountsBindings}
      enabledActions={preparedAccountsActions}
      onIntent={onAccountsIntent}
      onThemeChange={(theme) => p.setTheme(theme)}
      insets={{ top: 0, bottom: safeInsets.bottom }}
      adapters={expoAdapters}
      overlayId={preparedOverlay}
      onOverlayChange={setPreparedOverlay}
    />
  );
  const preparedSettingsBindings: Record<string, NodeBinding> = {
    "SettingsManagement/main": {
      render: () => (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingTop: 8,
            paddingBottom: 24,
          }}
        >
          <SettingsOverview
            p={p}
            data={data}
            onOpen={(section, origin) => {
              setSettingsOrigin(origin);
              if (section === "sources") {
                setInboxOrigin("settings");
                setTab("sources");
              } else if (section === "rules") setTab("channels");
              else if (section === "processing") openStudio();
              else setSettingsPanel(section);
            }}
          />
        </ScrollView>
      ),
    },
    "HomeWorkspace/quick-actions-sheet.2.3.2": { hidden: true },
    "HomeWorkspace/quick-actions-sheet.2.3.6": { hidden: true },
    "HomeWorkspace/quick-actions-sheet.2.3.7": { hidden: true },
  };
  const preparedSettingsActions = new Set([
    "SettingsManagement/theme-toggle",
    "SettingsManagement/nav.1",
    "SettingsManagement/nav.2",
    "SettingsManagement/nav.3.1",
    "SettingsManagement/nav.4",
    "SettingsManagement/nav.5",
    "HomeWorkspace/quick-actions-sheet.2.3.1",
    "HomeWorkspace/quick-actions-sheet.2.3.3",
    "HomeWorkspace/quick-actions-sheet.2.3.4",
    "HomeWorkspace/quick-actions-sheet.2.3.5",
  ]);
  const onSettingsIntent = (intent: Intent) => {
    if (intent.id === "SettingsManagement/theme-toggle") {
      p.setTheme(p.dark ? "light" : "dark");
      return;
    }
    if (intent.id === "SettingsManagement/nav.3.1") {
      setPreparedOverlay("QuickActions");
      return;
    }
    if (
      intent.id === "HomeWorkspace/sheet-scrim" ||
      intent.id === "HomeWorkspace/close-qa"
    ) {
      setPreparedOverlay(null);
      return;
    }
    if (intent.id === "HomeWorkspace/quick-actions-sheet.2.3.1") {
      setPreparedOverlay(null);
      void pickFiles();
      return;
    }
    if (intent.id === "HomeWorkspace/quick-actions-sheet.2.3.3") {
      setPreparedOverlay(null);
      setInboxOrigin("settings");
      setTab("inbox");
      void scanSources();
      return;
    }
    if (
      intent.id === "HomeWorkspace/quick-actions-sheet.2.3.4" ||
      intent.id === "HomeWorkspace/quick-actions-sheet.2.3.5"
    ) {
      setPreparedOverlay(null);
      openStudio(intent.id.endsWith(".2.3.4") ? "LosslessVideoEditor" : "VideoReexport");
      return;
    }
    const destinations: Record<string, Tab> = {
      "SettingsManagement/nav.1": "home",
      "SettingsManagement/nav.2": "library",
      "SettingsManagement/nav.4": "queue",
      "SettingsManagement/nav.5": "channels",
    };
    const destination = destinations[intent.id];
    if (destination) setTab(destination);
  };
  const preparedSettingsScreen = (
    <ContentHubScreen
      screen="SettingsManagement"
      theme={p.dark ? "dark" : "light"}
      mode="connected"
      translate={p.t}
      staticTextIds={
        new Set([
          "SettingsManagement/header.1.2.1",
          "SettingsManagement/header.1.2.2",
          "SettingsManagement/nav.1.2",
          "SettingsManagement/nav.2.2",
          "SettingsManagement/nav.4.2",
          "SettingsManagement/nav.5.2",
          "HomeWorkspace/qa-title",
          "HomeWorkspace/quick-actions-sheet.2.3.1.2",
          "HomeWorkspace/quick-actions-sheet.2.3.3.2",
          "HomeWorkspace/quick-actions-sheet.2.3.4.2",
          "HomeWorkspace/quick-actions-sheet.2.3.5.2",
        ])
      }
      bindings={preparedSettingsBindings}
      enabledActions={preparedSettingsActions}
      onIntent={onSettingsIntent}
      onThemeChange={(theme) => p.setTheme(theme)}
      insets={{ top: 0, bottom: safeInsets.bottom }}
      adapters={expoAdapters}
      overlayId={preparedOverlay}
      onOverlayChange={setPreparedOverlay}
    />
  );
  const duplicateHashes = new Set(
    data.contents
      .filter(
        (content, index, items) =>
          items.filter((candidate) => candidate.hash === content.hash).length >
          1,
      )
      .map((content) => content.hash),
  );
  const inboxContents = data.contents.filter((content) => {
    const matchesStatus =
      inboxStatus === "all" ||
      (inboxStatus === "ready" && content.status === "ready") ||
      (inboxStatus === "missing-caption" && !content.caption.trim()) ||
      (inboxStatus === "duplicates" && duplicateHashes.has(content.hash));
    if (!matchesStatus) return false;
    const terms = [
      content.title,
      content.sourceFileName,
      fullCaption(content),
      content.attribution,
      ...data.tasks
        .filter((task) => task.contentId === content.id)
        .map((task) => {
          const account = data.channels.find(
            (channel) => channel.id === task.channelId,
          );
          return [account?.username, account?.name].join(" ");
        }),
    ];
    return terms
      .join(" ")
      .toLocaleLowerCase()
      .includes(inboxQuery.toLocaleLowerCase());
  });
  const inboxBindings: Record<string, NodeBinding> = {
    "SmartInbox/header.1.2.2": {
      text: `${data.sources.length} ${t("FOLDERS")} · ${data.contents.length} ${t("ITEMS")}`,
    },
    "SmartInbox/main": {
      render: () => (
        <FlatList
          data={inboxContents}
          keyExtractor={(content) => content.id}
          contentContainerStyle={{ padding: 16, gap: 10, paddingBottom: 32 }}
          keyboardShouldPersistTaps="handled"
          ListHeaderComponent={
            <View style={{ gap: 12, paddingBottom: 4 }}>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
              >
                <TextInput
                  accessibilityLabel={t("Search inbox")}
                  placeholder={t("Filter media, .docx, @channel...")}
                  placeholderTextColor={p.muted}
                  value={inboxQuery}
                  onChangeText={setInboxQuery}
                  style={{
                    flex: 1,
                    minWidth: 0,
                    minHeight: 48,
                    paddingHorizontal: 14,
                    borderRadius: 14,
                    backgroundColor: p.surface,
                    color: p.text,
                    fontSize: 15,
                  }}
                />
                <Btn p={p} onPress={() => setTab("sources")}>
                  {t("Watched folders")}
                </Btn>
              </View>
              <Chips
                p={p}
                horizontal
                value={inboxStatus}
                items={[
                  { id: "all", label: `${t("All")} (${data.contents.length})` },
                  { id: "ready", label: `${t("Ready")} (${readyCount})` },
                  {
                    id: "missing-caption",
                    label: `${t("No Caption")} (${awaitingCaptionCount})`,
                  },
                  {
                    id: "duplicates",
                    label: `${t("Duplicates")} (${duplicateHashes.size})`,
                  },
                ]}
                onChange={setInboxStatus}
              />
              <InboxSources
                library={data}
                p={p}
                busy={busy}
                save={persist}
                execute={run}
                pickMedia={() => pickFiles()}
                scan={scanSources}
              />
              {selecting && (
                <View
                  style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
                >
                  <Text style={{ flex: 1, color: p.text }}>
                    {selectedIds.length} {t("selected")}
                  </Text>
                  <Btn
                    p={p}
                    danger
                    disabled={busy || !selectedIds.length}
                    onPress={() => deleteContents([...selectedIds])}
                  >
                    {t("Delete selected")}
                  </Btn>
                </View>
              )}
            </View>
          }
          ListEmptyComponent={
            <Text style={{ color: p.muted, paddingVertical: 24 }}>
              {data.contents.length
                ? t("No content matches this inbox filter")
                : t(
                    "No content yet. Choose media or connect a watched folder.",
                  )}
            </Text>
          }
          renderItem={({ item: content }) => (
            <LibraryContentCard
              c={content}
              p={p}
              grid={false}
              selecting={selecting}
              selected={selectedIds.includes(content.id)}
              channels={data.tasks
                .filter(
                  (task) =>
                    task.contentId === content.id &&
                    task.status !== "cancelled",
                )
                .map((task) => {
                  const account = data.channels.find(
                    (channel) => channel.id === task.channelId,
                  );
                  return account?.username || account?.name;
                })
                .filter((name): name is string => !!name)}
              onSelect={() =>
                setSelectedIds((ids) =>
                  ids.includes(content.id)
                    ? ids.filter((id) => id !== content.id)
                    : [...ids, content.id],
                )
              }
              onDetails={() => edit(content)}
              onShare={() => void share(content)}
              onDelete={() => deleteContent(content)}
              disabled={busy}
              onStartSelection={() => {
                setSelecting(true);
                setSelectedIds((ids) =>
                  ids.includes(content.id) ? ids : [...ids, content.id],
                );
              }}
            />
          )}
        />
      ),
    },
    "HomeWorkspace/quick-actions-sheet.2.3.2": { hidden: true },
    "HomeWorkspace/quick-actions-sheet.2.3.6": { hidden: true },
    "HomeWorkspace/quick-actions-sheet.2.3.7": { hidden: true },
  };
  const inboxActions = new Set([
    "SmartInbox/scan-btn",
    "SmartInbox/theme-toggle",
    "SmartInbox/nav.1",
    "SmartInbox/nav.2",
    "SmartInbox/nav.3.1",
    "SmartInbox/nav.4",
    "SmartInbox/nav.5",
    "HomeWorkspace/quick-actions-sheet.2.3.1",
    "HomeWorkspace/quick-actions-sheet.2.3.3",
    "HomeWorkspace/quick-actions-sheet.2.3.4",
    "HomeWorkspace/quick-actions-sheet.2.3.5",
  ]);
  const onInboxIntent = (intent: Intent) => {
    if (intent.id === "SmartInbox/theme-toggle") {
      p.setTheme(p.dark ? "light" : "dark");
      return;
    }
    if (intent.id === "SmartInbox/scan-btn") {
      void scanSources();
      return;
    }
    if (intent.id === "SmartInbox/nav.3.1") {
      setPreparedOverlay("QuickActions");
      return;
    }
    if (
      intent.id === "HomeWorkspace/sheet-scrim" ||
      intent.id === "HomeWorkspace/close-qa"
    ) {
      setPreparedOverlay(null);
      return;
    }
    if (intent.id === "HomeWorkspace/quick-actions-sheet.2.3.1") {
      setPreparedOverlay(null);
      void pickFiles();
      return;
    }
    if (intent.id === "HomeWorkspace/quick-actions-sheet.2.3.3") {
      setPreparedOverlay(null);
      void scanSources();
      return;
    }
    if (
      intent.id === "HomeWorkspace/quick-actions-sheet.2.3.4" ||
      intent.id === "HomeWorkspace/quick-actions-sheet.2.3.5"
    ) {
      setPreparedOverlay(null);
      openStudio(intent.id.endsWith(".2.3.4") ? "LosslessVideoEditor" : "VideoReexport");
      return;
    }
    const destinations: Record<string, Tab> = {
      "SmartInbox/nav.1": "home",
      "SmartInbox/nav.2": "library",
      "SmartInbox/nav.4": "queue",
      "SmartInbox/nav.5": "channels",
    };
    const destination = destinations[intent.id];
    if (destination) setTab(destination);
  };
  const preparedInboxScreen = (
    <ContentHubScreen
      screen="SmartInbox"
      theme={p.dark ? "dark" : "light"}
      mode="connected"
      translate={p.t}
      staticTextIds={
        new Set([
          "SmartInbox/header.1.2.1",
          "SmartInbox/header.2.1.2",
          "SmartInbox/nav.1.2",
          "SmartInbox/nav.2.2",
          "SmartInbox/nav.4.2",
          "SmartInbox/nav.5.2",
          "HomeWorkspace/qa-title",
          "HomeWorkspace/quick-actions-sheet.2.3.1.2",
          "HomeWorkspace/quick-actions-sheet.2.3.3.2",
          "HomeWorkspace/quick-actions-sheet.2.3.4.2",
          "HomeWorkspace/quick-actions-sheet.2.3.5.2",
        ])
      }
      bindings={inboxBindings}
      enabledActions={inboxActions}
      onIntent={onInboxIntent}
      onThemeChange={(theme) => p.setTheme(theme)}
      insets={{ top: 0, bottom: safeInsets.bottom }}
      adapters={expoAdapters}
      overlayId={preparedOverlay}
      onOverlayChange={setPreparedOverlay}
    />
  );
  const preparedSourcesBindings: Record<string, NodeBinding> = {
    "SourceFolders/main": {
      render: () => (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ padding: 16, paddingBottom: 28 }}
        >
          <InboxSources
            library={data}
            p={p}
            busy={busy}
            save={persist}
            execute={run}
            pickMedia={() => pickFiles()}
            scan={scanSources}
            initialExpanded
          />
        </ScrollView>
      ),
    },
    "SourceFolders/footer.1": { hidden: true },
  };
  const sourceActions = new Set([
    "SourceFolders/header.1.1",
    "SourceFolders/rescan-all-btn",
    "SourceFolders/theme-toggle",
  ]);
  const onSourcesIntent = (intent: Intent) => {
    if (intent.id === "SourceFolders/theme-toggle") {
      p.setTheme(p.dark ? "light" : "dark");
    } else if (intent.id === "SourceFolders/rescan-all-btn") {
      void scanSources();
    } else if (intent.id === "SourceFolders/header.1.1") {
      setTab("inbox");
    }
  };
  const preparedSourcesScreen = (
    <ContentHubScreen
      screen="SourceFolders"
      theme={p.dark ? "dark" : "light"}
      mode="connected"
      translate={p.t}
      staticTextIds={
        new Set([
          "SourceFolders/header.1.2.1",
          "SourceFolders/header.1.2.2",
          "SourceFolders/header.2.1.2",
          "SourceFolders/footer.1.2",
        ])
      }
      bindings={preparedSourcesBindings}
      enabledActions={sourceActions}
      onIntent={onSourcesIntent}
      onThemeChange={(theme) => p.setTheme(theme)}
      insets={{ top: 0, bottom: safeInsets.bottom }}
      adapters={expoAdapters}
    />
  );
  const packageDraft = editor?.kind === "content" ? editor : null;
  const packageTags = packageDraft
    ? packageDraft.content.tags.map((tag) =>
        tag.startsWith("#") ? tag : `#${tag}`,
      )
    : [];
  const packageBindings: Record<string, NodeBinding> = packageDraft
    ? {
        "ContentPackageEditor/header.1.2.1": {
          text: "Content Package",
        },
        "ContentPackageEditor/header.1.2.2": {
          text:
            packageDraft.content.status === "ready"
              ? p.t("Ready")
              : p.t("Draft"),
        },
        "ContentPackageEditor/media-strip-heading": {
          text: `${p.t("Media")} (${contentAssets(packageDraft.content).length})`,
        },
        "ContentPackageEditor/main.1.1.2": {
          text: p.t("Original media. Manage files in Details."),
        },
        "ContentPackageEditor/main.1": {
          render: () => (
            <View
              style={{ gap: 10, paddingHorizontal: 16, paddingVertical: 14 }}
            >
              <Text style={{ color: p.text, fontSize: 17, fontWeight: "700" }}>
                {p.t("Media")} ({contentAssets(packageDraft.content).length})
              </Text>
              <Field p={p} label="Title" value={packageDraft.title} onChangeText={(title) => setEditor((currentEditor) => currentEditor?.kind === "content" ? { ...currentEditor, title } : currentEditor)} />
              {packageDraft.content.sourceFileName.match(/\.(mp4|mov)$/i) && isManagedMedia(packageDraft.content.mediaAssetId) && new File(packageDraft.content.mediaAssetId).exists && <VideoPreview key={packageDraft.content.mediaAssetId} uri={packageDraft.content.mediaAssetId} p={p} />}
              {packageDraft.content.sourceFileName.match(/\.(mp4|mov)$/i) && <View style={{ flexDirection: "row", gap: 8 }}><Btn p={p} onPress={() => { setStudioOpen(false); openStudio("LosslessVideoEditor", packageDraft.content.id); }}>Lossless Cut</Btn><Btn p={p} onPress={() => { setStudioOpen(false); openStudio("VideoReexport", packageDraft.content.id); }}>Video Re-export</Btn></View>}
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={{ flexDirection: "row", gap: 10 }}>
                  {contentAssets(packageDraft.content).map((asset, index) => (
                    <View
                      key={asset.id}
                      style={{
                        width: 112,
                        height: 132,
                        borderRadius: 14,
                        overflow: "hidden",
                        backgroundColor: p.surfaceLow,
                      }}
                    >
                      {asset.mimeType.startsWith("image/") ? (
                        <Image
                          source={{ uri: asset.id }}
                          accessibilityLabel={asset.filename}
                          resizeMode="cover"
                          style={{ width: "100%", height: 96 }}
                        />
                      ) : (
                        <View
                          style={{
                            width: "100%",
                            height: 96,
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Ionicons
                            name="videocam-outline"
                            size={28}
                            color={p.muted}
                          />
                        </View>
                      )}
                      <Text
                        numberOfLines={1}
                        style={{ color: p.text, fontSize: 12, padding: 6 }}
                      >
                        {`${index + 1}. ${asset.filename}`}
                      </Text>
                    </View>
                  ))}
                </View>
              </ScrollView>
            </View>
          ),
        },
        "ContentPackageEditor/main.1.2.4": { hidden: true },
        "ContentPackageEditor/main.2.1.1.2": {
          text: packageDraft.content.originalCaptionText
            ? `· ${packageDraft.content.sourceFileName}`
            : "",
          hidden: !packageDraft.content.originalCaptionText,
        },
        "ContentPackageEditor/main.2.1.2.1": {
          label: p.t("Caption tools"),
        },
        "ContentPackageEditor/main.2.1.2.1.2": {
          text: p.t("Caption tools"),
        },
        "ContentPackageEditor/main.2.1.2.2.2": { text: p.t("Copy") },
        "ContentPackageEditor/caption-text": {
          value: packageDraft.caption,
          placeholder: p.t("Caption"),
          disabled: busy,
        },
        "ContentPackageEditor/main.2.3.1": {
          text: `${packageDraft.caption.length.toLocaleString()} / 2,200 ${p.t("chars")}`,
        },
        "ContentPackageEditor/main.2.3.2": {
          text: p.t("Saved on this device"),
        },
        "ContentPackageEditor/hashtags-heading": {
          text: `${p.t("Hashtags")} (${packageTags.length})`,
        },
        "ContentPackageEditor/main.3.1.2": {
          hidden: packageTags.length === 0,
        },
        "ContentPackageEditor/main.3.2": {
          render: () => (
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              {packageTags.map((tag) => (
                <Text
                  key={tag}
                  style={{
                    color: p.accent,
                    backgroundColor: p.surfaceLow,
                    paddingHorizontal: 10,
                    paddingVertical: 6,
                    borderRadius: 16,
                  }}
                >
                  {tag}
                </Text>
              ))}
              {!packageTags.length && (
                <Text style={{ color: p.muted }}>{p.t("No tags added")}</Text>
              )}
            </View>
          ),
        },
        "ContentPackageEditor/main.4.1.2": {
          hidden: !packageDraft.content.attribution,
        },
        "ContentPackageEditor/copy-all-label": {
          text: p.t("Copy all text"),
        },
        "ContentPackageEditor/footer.2.2": {
          text: p.t("Save changes"),
        },
        "ContentPackageEditor/main.4.2": {
          render: () => (
            <View style={{ gap: 8 }}>
              <DetailsSection title="Organization & credits" p={p}>
                <Field p={p} label="Folder" value={packageDraft.content.folder} onChangeText={(folder) => setEditor((e) => e?.kind === "content" ? { ...e, content: { ...e.content, folder } } : e)} />
                <Field p={p} label="Tags" value={packageDraft.content.tags.join(", ")} onChangeText={(value) => setEditor((e) => e?.kind === "content" ? { ...e, content: { ...e.content, tags: value.split(",").map((v) => v.trim()).filter(Boolean) } } : e)} />
                <Field p={p} label="Attribution" value={packageDraft.content.attribution} onChangeText={(attribution) => setEditor((e) => e?.kind === "content" ? { ...e, content: { ...e.content, attribution } } : e)} />
                <Field p={p} label="Source URL" value={packageDraft.content.sourceUrl} onChangeText={(sourceUrl) => setEditor((e) => e?.kind === "content" ? { ...e, content: { ...e.content, sourceUrl } } : e)} />
                <Field p={p} label="License" value={packageDraft.content.license} onChangeText={(license) => setEditor((e) => e?.kind === "content" ? { ...e, content: { ...e.content, license } } : e)} />
              </DetailsSection>
              <DetailsSection title="Publishing & schedule" p={p}>
                <PublishingOptions p={p} status={packageDraft.content.status} targets={packageDraft.targets} channels={data.channels} schedule={packageDraft.schedule} onStatus={(status) => setEditor((e) => e?.kind === "content" ? { ...e, content: { ...e.content, status } } : e)} onTargets={(targets) => setEditor((e) => e?.kind === "content" ? { ...e, targets } : e)} onSchedule={(schedule) => setEditor((e) => e?.kind === "content" ? { ...e, schedule } : e)} />
              </DetailsSection>
              {data.channels.length ? (
                data.channels.map((account) => {
                  const selected = packageDraft.targets.includes(account.id);
                  return (
                    <Pressable
                      key={account.id}
                      accessibilityRole="checkbox"
                      accessibilityLabel={`${account.username || account.name}, ${account.platform}`}
                      accessibilityState={{ checked: selected, disabled: busy }}
                      disabled={busy}
                      onPress={() =>
                        setEditor((currentEditor) =>
                          currentEditor?.kind !== "content"
                            ? currentEditor
                            : {
                                ...currentEditor,
                                targets: selected
                                  ? currentEditor.targets.filter(
                                      (id) => id !== account.id,
                                    )
                                  : [...currentEditor.targets, account.id],
                              },
                        )
                      }
                      style={{
                        minHeight: 48,
                        borderRadius: 12,
                        paddingHorizontal: 12,
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 10,
                        backgroundColor: p.surfaceLow,
                      }}
                    >
                      <Ionicons
                        name={selected ? "checkbox" : "square-outline"}
                        size={22}
                        color={selected ? p.accent : p.muted}
                      />
                      <Text style={{ color: p.text, flex: 1 }}>
                        {account.username || account.name} · {account.platform}
                      </Text>
                    </Pressable>
                  );
                })
              ) : (
                <Text style={{ color: p.muted }}>
                  {p.t("No channels added")}
                </Text>
              )}
              {!!packageDraft.content.attribution && (
                <Text style={{ color: p.muted }}>
                  {p.t("Attribution")}: {packageDraft.content.attribution}
                </Text>
              )}
              <DetailsSection title="File actions" p={p}>
                {packageDraft.content.sourceFileName.toLowerCase().endsWith(".mp4") && <NativeMediaInspector uri={packageDraft.content.mediaAssetId} p={p} />}
                <Btn p={p} onPress={() => relink(packageDraft.content)}>Relink media</Btn>
                <Btn p={p} disabled={busy} onPress={() => void share({ ...packageDraft.content, caption: packageDraft.caption })}>{packageDraft.caption.trim() ? "Copy & share" : "Share media"}</Btn>
                <Btn danger p={p} onPress={() => deleteContent(packageDraft.content)}>Delete content</Btn>
              </DetailsSection>
            </View>
          ),
        },
        "ContentPackageEditor/footer.2": {
          label: p.t("Save changes"),
          disabled: busy,
        },
      }
    : {};
  const packageActions = new Set([
    "ContentPackageEditor/header.1.1",
    "ContentPackageEditor/theme-toggle",
    "ContentPackageEditor/main.2.1.2.1",
    "ContentPackageEditor/main.2.1.2.2",
    "ContentPackageEditor/main.3.1.2",
    "ContentPackageEditor/main.4.1.2",
    "ContentPackageEditor/copy-all-btn",
    "ContentPackageEditor/footer.2",
    "ContentPackageEditor/caption-text",
  ]);
  const onPackageIntent = (intent: Intent) => {
    if (
      intent.kind === "input" &&
      intent.id === "ContentPackageEditor/caption-text"
    ) {
      updateCaptionDraft(String(intent.value ?? ""));
      return;
    }
    if (intent.id === "ContentPackageEditor/theme-toggle") {
      p.setTheme(p.dark ? "light" : "dark");
    } else if (intent.id === "ContentPackageEditor/header.1.1") {
      closePreparedPackage();
    } else if (intent.id === "ContentPackageEditor/main.2.1.2.1") {
      setCaptionHistory({ undo: [], redo: [] });
      setPreparedCaptionOpen(true);
    } else if (
      intent.id === "ContentPackageEditor/main.2.1.2.2" ||
      intent.id === "ContentPackageEditor/copy-all-btn"
    ) {
      if (packageDraft) {
        const content = {
          ...packageDraft.content,
          ...captionParts(packageDraft.caption),
        };
        void run(async () => {
          const text = fullCaption(content);
          if (!text.trim()) throw Error("Add a caption before copying.");
          await Clipboard.setStringAsync(text);
          notice("Caption copied");
        });
      }
    } else if (intent.id === "ContentPackageEditor/main.3.1.2") {
      if (packageTags.length)
        void run(async () => {
          await Clipboard.setStringAsync(packageTags.join(" "));
          notice("Hashtags copied");
        });
    } else if (intent.id === "ContentPackageEditor/main.4.1.2") {
      if (packageDraft?.content.attribution)
        void run(async () => {
          await Clipboard.setStringAsync(packageDraft.content.attribution);
          notice("Attribution copied");
        });
    } else if (intent.id === "ContentPackageEditor/footer.2") {
      void saveEditor();
    }
  };
  const preparedPackageScreen = packageDraft ? (
    <ContentHubScreen
      screen="ContentPackageEditor"
      theme={p.dark ? "dark" : "light"}
      mode="connected"
      translate={p.t}
      staticTextIds={
        new Set([
          "ContentPackageEditor/caption-heading",
          "ContentPackageEditor/attr-heading",
        ])
      }
      bindings={packageBindings}
      enabledActions={packageActions}
      onIntent={onPackageIntent}
      onThemeChange={(theme) => p.setTheme(theme)}
      insets={{ top: 0, bottom: safeInsets.bottom }}
      adapters={expoAdapters}
    />
  ) : null;
  const captionBindings: Record<string, NodeBinding> = packageDraft
    ? {
        "CaptionStudio/header.1.2.1": { text: p.t("Caption Studio") },
        "CaptionStudio/header.1.2.2": {
          text: p.t("Local editing · VI / EN"),
        },
        "CaptionStudio/header.2.1": {
          disabled: !captionHistory.undo.length,
        },
        "CaptionStudio/header.2.2": {
          disabled: !captionHistory.redo.length,
        },
        "CaptionStudio/main.1": {
          viewStyle: { flexWrap: "wrap", alignItems: "center", gap: 8 },
        },
        "CaptionStudio/main.1.1": {
          viewStyle: { flexDirection: "row", alignItems: "center", gap: 6 },
        },
        "CaptionStudio/main.2.1": {
          viewStyle: { flexWrap: "wrap", alignItems: "center", gap: 6 },
        },
        "CaptionStudio/main.1.1.1": {
          selected: captionLanguage === "vi",
          label: p.t("Vietnamese"),
        },
        "CaptionStudio/main.1.1.2": {
          selected: captionLanguage === "en",
          label: p.t("English"),
        },
        "CaptionStudio/main.1.1.1.1": { text: p.t("Vietnamese") },
        "CaptionStudio/main.1.1.2.1": { text: p.t("English") },
        "CaptionStudio/main.1.2.2": { text: p.t("Import DOCX or Markdown") },
        "CaptionStudio/main.2.1.1.2": { text: p.t("Find and replace") },
        "CaptionStudio/main.2.1.2.2": { text: p.t("Clean spaces") },
        "CaptionStudio/main.2.1.3.2": { text: p.t("Line breaks") },
        "CaptionStudio/main.2.2": {
          value: packageDraft.caption,
          placeholder: p.t("Caption"),
          disabled: busy,
        },
        "CaptionStudio/main.2.3.1": {
          text: `${packageDraft.caption.length.toLocaleString()} ${p.t("chars")}`,
        },
        "CaptionStudio/main.3.1.2": {
          text: `${data.templates.length} ${p.t("saved templates")}`,
        },
        "CaptionStudio/main.3.2": {
          render: () => (
            <View style={{ gap: 8 }}>
              {data.templates.length ? (
                data.templates.map((template) => (
                  <Pressable
                    key={template.id}
                    accessibilityRole="button"
                    accessibilityLabel={`${p.t("Add template")}: ${template.name}`}
                    disabled={busy}
                    onPress={() =>
                      updateCaptionDraft(
                        packageDraft.caption.trim()
                          ? `${packageDraft.caption.trim()}\n\n${template.text}`
                          : template.text,
                      )
                    }
                    style={{
                      minHeight: 48,
                      padding: 12,
                      borderRadius: 12,
                      backgroundColor: p.surfaceLow,
                      justifyContent: "center",
                    }}
                  >
                    <Text style={{ color: p.text, fontWeight: "600" }}>
                      + {template.name}
                    </Text>
                    <Text numberOfLines={2} style={{ color: p.muted }}>
                      {template.text}
                    </Text>
                  </Pressable>
                ))
              ) : (
                <Text style={{ color: p.muted }}>
                  {p.t("No saved caption templates")}
                </Text>
              )}
            </View>
          ),
        },
        "CaptionStudio/main.4": { hidden: true },
        "CaptionStudio/footer.1.2": { text: p.t("Copy text") },
        "CaptionStudio/footer.2.2": { text: p.t("Apply to package") },
      }
    : {};
  const captionActions = new Set([
    "CaptionStudio/header.1.1",
    "CaptionStudio/header.2.1",
    "CaptionStudio/header.2.2",
    "CaptionStudio/theme-toggle",
    "CaptionStudio/main.1.1.1",
    "CaptionStudio/main.1.1.2",
    "CaptionStudio/main.1.2",
    "CaptionStudio/main.2.1.1",
    "CaptionStudio/main.2.1.2",
    "CaptionStudio/main.2.1.3",
    "CaptionStudio/main.2.2",
    "CaptionStudio/footer.1",
    "CaptionStudio/footer.2",
  ]);
  function undoCaption() {
    const previous = captionHistory.undo.at(-1);
    if (previous === undefined) return;
    setCaptionHistory((history) => ({
      undo: history.undo.slice(0, -1),
      redo: [...history.redo, packageDraft?.caption ?? ""],
    }));
    setEditor((currentEditor) =>
      currentEditor?.kind === "content"
        ? { ...currentEditor, caption: previous }
        : currentEditor,
    );
  }
  function redoCaption() {
    const next = captionHistory.redo.at(-1);
    if (next === undefined) return;
    setCaptionHistory((history) => ({
      undo: [...history.undo, packageDraft?.caption ?? ""],
      redo: history.redo.slice(0, -1),
    }));
    setEditor((currentEditor) =>
      currentEditor?.kind === "content"
        ? { ...currentEditor, caption: next }
        : currentEditor,
    );
  }
  async function importCaptionDocument() {
    await run(async () => {
      const result = await DocumentPicker.getDocumentAsync({
        type: [
          "text/markdown",
          "text/plain",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ],
        copyToCacheDirectory: true,
      });
      if (result.canceled) return;
      const asset = result.assets[0];
      const file = new File(asset.uri);
      if (file.size > limits.document)
        throw Error("Caption documents cannot exceed 10 MB.");
      const caption = await readDocument({
        name: asset.name,
        size: file.size,
        bytes: () => file.bytes(),
      });
      updateCaptionDraft(caption);
      notice("Caption imported");
    });
  }
  const onCaptionIntent = (intent: Intent) => {
    if (intent.kind === "input" && intent.id === "CaptionStudio/main.2.2") {
      updateCaptionDraft(String(intent.value ?? ""));
      return;
    }
    if (intent.id === "CaptionStudio/theme-toggle") {
      p.setTheme(p.dark ? "light" : "dark");
    } else if (intent.id === "CaptionStudio/header.1.1") {
      setCaptionFindOpen(false);
      setPreparedCaptionOpen(false);
      setPreparedPackageOpen(true);
    } else if (intent.id === "CaptionStudio/header.2.1") {
      undoCaption();
    } else if (intent.id === "CaptionStudio/header.2.2") {
      redoCaption();
    } else if (intent.id === "CaptionStudio/main.1.1.1") {
      setCaptionLanguage("vi");
    } else if (intent.id === "CaptionStudio/main.1.1.2") {
      setCaptionLanguage("en");
    } else if (intent.id === "CaptionStudio/main.1.2") {
      void importCaptionDocument();
    } else if (intent.id === "CaptionStudio/main.2.1.1") {
      setCaptionFindOpen(true);
    } else if (intent.id === "CaptionStudio/main.2.1.2") {
      updateCaptionDraft(
        packageDraft?.caption
          .replace(/[\t\u00a0 ]+/g, " ")
          .replace(/ *\n */g, "\n")
          .trim() ?? "",
      );
    } else if (intent.id === "CaptionStudio/main.2.1.3") {
      updateCaptionDraft(
        packageDraft?.caption
          .replace(/\r\n?/g, "\n")
          .replace(/\n{3,}/g, "\n\n") ?? "",
      );
    } else if (intent.id === "CaptionStudio/footer.1") {
      if (packageDraft)
        void run(async () => {
          const text = fullCaption({
            ...packageDraft.content,
            ...captionParts(packageDraft.caption),
          });
          if (!text.trim()) throw Error("Add a caption before copying.");
          await Clipboard.setStringAsync(text);
          notice("Caption copied");
        });
    } else if (intent.id === "CaptionStudio/footer.2") {
      setCaptionFindOpen(false);
      setPreparedCaptionOpen(false);
      setPreparedPackageOpen(true);
    }
  };
  const preparedCaptionScreen = packageDraft ? (
    <ContentHubScreen
      screen="CaptionStudio"
      theme={p.dark ? "dark" : "light"}
      mode="connected"
      translate={p.t}
      staticTextIds={
        new Set([
          "CaptionStudio/main.1.1.1.1",
          "CaptionStudio/main.1.1.2.1",
          "CaptionStudio/extract-heading",
        ])
      }
      bindings={captionBindings}
      enabledActions={captionActions}
      onIntent={onCaptionIntent}
      onThemeChange={(theme) => p.setTheme(theme)}
      insets={{ top: 0, bottom: safeInsets.bottom }}
      adapters={expoAdapters}
    />
  ) : null;
  const preparedMain: boolean = Boolean(
    tab === "home" ||
    tab === "library" ||
    tab === "inbox" ||
    tab === "sources" ||
    tab === "queue" ||
    tab === "channels" ||
    tab === "settings",
  );
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: p.bg }}
      edges={["top", "left", "right"]}
    >
      <StatusBar barStyle={p.dark ? "light-content" : "dark-content"} />
      {preparedCaptionOpen && preparedCaptionScreen ? (
        preparedCaptionScreen
      ) : preparedPackageOpen && preparedPackageScreen ? (
        preparedPackageScreen
      ) : preparedMain ? (
        preparedHome ? (
          <ContentHubScreen
            screen="HomeWorkspace"
            theme={p.dark ? "dark" : "light"}
            mode="connected"
            translate={p.t}
            staticTextIds={homeStaticTextIds}
            bindings={homeBindings}
            enabledActions={homeActions}
            onIntent={onHomeIntent}
            onThemeChange={(theme) => p.setTheme(theme)}
            insets={{ top: 0, bottom: safeInsets.bottom }}
            adapters={expoAdapters}
            overlayId={preparedOverlay}
            onOverlayChange={setPreparedOverlay}
          />
        ) : tab === "library" ? (
          preparedLibraryScreen
        ) : tab === "inbox" ? (
          preparedInboxScreen
        ) : tab === "sources" ? (
          preparedSourcesScreen
        ) : tab === "queue" ? (
          preparedQueueScreen
        ) : tab === "channels" ? (
          preparedAccountsScreen
        ) : (
          preparedSettingsScreen
        )
      ) : (
        <>
          <StitchTopBar
            p={p}
            title={
              tab === "library"
                ? "Content Library"
                : tab === "queue"
                  ? "Publishing"
                  : tab === "channels"
                    ? "Accounts"
                    : tab === "settings"
                      ? "Settings"
                      : "Content Hub"
            }
            subtitle={
              tab === "library"
                ? data.contents.reduce(
                    (sum, item) => sum + Math.max(1, item.assets.length),
                    0,
                  ) +
                  " " +
                  t("ASSETS") +
                  " · " +
                  data.contents.length +
                  " " +
                  t("PACKAGES")
                : tab === "queue"
                  ? "MULTI-ACCOUNT QUEUE"
                  : "TPT WORKSPACE"
            }
            action={
              tab === "queue"
                ? {
                    label: "Switcher",
                    icon: "swap_horiz",
                    onPress: () => setSwitcherOpen(true),
                    ref: switcherButton,
                  }
                : undefined
            }
            onSettings={() => setTab("settings")}
            onViewChange={
              tab === "library" ? () => setLibraryGrid(!libraryGrid) : undefined
            }
            grid={libraryGrid}
            titleRef={tab === "library" ? filterButton : undefined}
            onTitlePress={
              tab === "library"
                ? () => {
                    Keyboard.dismiss();
                    setFiltersOpen(true);
                  }
                : undefined
            }
          />
          {tab === "library" && selecting && (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 8,
                paddingHorizontal: 18,
                paddingBottom: 10,
              }}
            >
              <Text
                accessibilityLiveRegion="polite"
                style={{ flex: 1, color: p.text, fontWeight: "600" }}
              >
                {selectedIds.length} {t("selected")}
              </Text>
              <Btn
                p={p}
                disabled={busy}
                onPress={() => {
                  setSelectedIds([]);
                  setSelecting(false);
                }}
              >
                Cancel
              </Btn>
              <Btn
                p={p}
                danger
                disabled={busy || !selectedIds.length}
                onPress={() => deleteContents([...selectedIds])}
              >
                Delete selected
              </Btn>
            </View>
          )}
          {tab === "library" ? (
            <FlatList
              key={libraryGrid ? "grid" : "list"}
              onLayout={(event) =>
                setLibraryWidth(event.nativeEvent.layout.width)
              }
              numColumns={libraryGrid ? 2 : 1}
              columnWrapperStyle={libraryGrid ? { gap: 12 } : undefined}
              ref={libraryList}
              data={filtered}
              keyboardShouldPersistTaps="handled"
              keyExtractor={(c) => c.id}
              ListFooterComponent={
                <AdBanner
                  p={p}
                  active={
                    !selecting &&
                    !editor &&
                    !studioOpen &&
                    !filtersOpen &&
                    !inboxOpen &&
                    !quickActionsOpen &&
                    !toast &&
                    !error &&
                    !progress
                  }
                />
              }
              contentContainerStyle={{
                paddingHorizontal: 16,
                paddingTop: 8,
                gap: 12,
                paddingBottom: 120,
              }}
              ListHeaderComponent={
                <View style={{ gap: 16, marginBottom: 4 }}>
                  <View
                    style={{ gap: 12, display: selecting ? "flex" : "none" }}
                  >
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
                          style={{
                            flexDirection: "row",
                            flexWrap: "wrap",
                            gap: 8,
                          }}
                        >
                          <Btn
                            p={p}
                            disabled={busy || !selectedIds.length}
                            onPress={() =>
                              run(async () => {
                                await persist({
                                  ...current.current!,
                                  contents: current.current!.contents.map(
                                    (item) =>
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
                                  contents: current.current!.contents.map(
                                    (item) =>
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
                                  contents: current.current!.contents.map(
                                    (item) =>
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
                                contents: current.current!.contents.map(
                                  (item) =>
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
                  <LibraryToolbar
                    p={p}
                    query={query}
                    onQueryChange={setQuery}
                    category={mediaCategory}
                    onCategoryChange={setMediaCategory}
                    inboxCount={data.sources.length}
                    inboxOpen={inboxOpen}
                    inboxRef={inboxButton}
                    onInbox={() => {
                      Keyboard.dismiss();
                      setInboxOpen(true);
                    }}
                  />
                  {(channel !== "all" ||
                    query !== "" ||
                    status !== "all" ||
                    mediaCategory !== "all") && (
                    <Pressable
                      accessibilityRole="button"
                      onPress={() => {
                        setChannel("all");
                        setStatus("all");
                        setMediaCategory("all");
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
                        setMediaCategory("all");
                        setChannel("all");
                      }}
                    >
                      {t("Clear filters")}
                    </Btn>
                  )}
                </Card>
              }
              renderItem={({ item: c }) => (
                <LibraryContentCard
                  grid={libraryGrid}
                  gridWidth={(libraryWidth - 44) / 2}
                  c={c}
                  p={p}
                  selecting={selecting}
                  selected={selectedIds.includes(c.id)}
                  channels={data.tasks
                    .filter(
                      (task) =>
                        task.contentId === c.id && task.status !== "cancelled",
                    )
                    .map(
                      (task) =>
                        data.channels.find(
                          (channel) => channel.id === task.channelId,
                        )?.name,
                    )
                    .filter((name): name is string => !!name)}
                  onSelect={() =>
                    setSelectedIds((ids) =>
                      ids.includes(c.id)
                        ? ids.filter((id) => id !== c.id)
                        : [...ids, c.id],
                    )
                  }
                  onDetails={() => edit(c)}
                  onShare={() => void share(c)}
                  onDelete={() => deleteContent(c)}
                  disabled={busy}
                  onStartSelection={() => {
                    setSelecting(true);
                    setSelectedIds((ids) =>
                      ids.includes(c.id) ? ids : [...ids, c.id],
                    );
                  }}
                />
              )}
            />
          ) : tab === "queue" ? (
            <PublishingScreen
              p={p}
              data={data}
              channel={queueChannel}
              onChannel={setQueueChannel}
              panel={queuePanel}
              onPanel={setQueuePanel}
              busy={busy}
              onCopy={(content) => void copy(content)}
              onShare={(content, task) => void share(content, task.id)}
              onConfirm={confirmPublishing}
              onDetails={edit}
              onOpenAccount={openPublishingAccount}
              footer={
                <AdBanner
                  p={p}
                  active={
                    !editor &&
                    !studioOpen &&
                    !filtersOpen &&
                    !switcherOpen &&
                    !quickActionsOpen &&
                    !toast &&
                    !error &&
                    !progress
                  }
                />
              }
            />
          ) : (
            <ScrollView
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={{
                paddingHorizontal:
                  tab === "home" || tab === "settings" ? 16 : 20,
                paddingTop: tab === "home" || tab === "settings" ? 8 : 0,
                gap: tab === "home" ? 16 : 18,
                paddingBottom: 120,
              }}
            >
              {tab === "home" && (
                <CreatorWorkspaceHome
                  p={p}
                  data={data}
                  recentItems={recentItems}
                  openTasks={openTasks}
                  onOpenLibrary={(nextStatus) => {
                    if (nextStatus) setStatus(nextStatus);
                    setTab("library");
                  }}
                  onOpenQueue={(channelId) => {
                    setQueueChannel(channelId ?? "all");
                    setTab("queue");
                  }}
                  onInbox={() => {
                    setTab("library");
                    setInboxOpen(true);
                  }}
                  onEdit={edit}
                  onImport={() => setTab("import")}
                  onStudio={() => openStudio()}
                  onQuickActions={() => setQuickActionsOpen(true)}
                />
              )}
              {tab === "import" && (
                <>
                  <Card p={p}>
                    <Heading p={p}>{t("Bring files together")}</Heading>
                    <Text style={{ color: p.muted }}>
                      {t(
                        "MP4, DOCX, TXT, JPG, PNG and ZIP. Matching filenames are paired automatically; ambiguous matches need your review.",
                      )}
                    </Text>
                    <Btn
                      primary
                      p={p}
                      disabled={busy}
                      onPress={() => pickFiles()}
                    >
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
                        onPress={() =>
                          changeReview(i, { selected: !r.selected })
                        }
                      >
                        {t(r.selected ? "✓ Selected" : "Select item")}
                      </Btn>
                      <Heading p={p}>{t("Media")}</Heading>
                      <Chips
                        p={p}
                        items={r.media.map((f) => ({
                          id: f.name,
                          label: f.name,
                        }))}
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
                              .catch((e) =>
                                changeReview(i, { error: eText(e) }),
                              );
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
              {tab === "channels" && (
                <>
                  <Heading p={p}>{t("Accounts")}</Heading>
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
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          gap: 12,
                        }}
                      >
                        <View
                          style={{
                            width: 42,
                            height: 42,
                            backgroundColor: p.secondaryContainer,
                            borderRadius: 21,
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Ionicons
                            name="person-outline"
                            size={20}
                            color={p.onSecondaryContainer}
                          />
                        </View>
                        <View style={{ flex: 1, gap: 4 }}>
                          <Heading p={p}>{c.name}</Heading>
                          <Text
                            numberOfLines={1}
                            style={{ color: p.muted, fontSize: 12 }}
                          >
                            {c.username} · {c.platform}
                          </Text>
                        </View>
                      </View>
                      <View
                        style={{
                          flexDirection: "row",
                          gap: 8,
                          flexWrap: "wrap",
                        }}
                      >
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
                                        channels:
                                          current.current!.channels.filter(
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
                      </View>
                    </Card>
                  ))}
                </>
              )}
              {tab === "settings" && (
                <SettingsOverview
                  p={p}
                  data={data}
                  onOpen={(section, origin) => {
                    setSettingsOrigin(origin);
                    if (section === "sources") setInboxOpen(true);
                    else if (section === "rules") setTab("channels");
                    else if (section === "processing") openStudio();
                    else setSettingsPanel(section);
                  }}
                />
              )}
            </ScrollView>
          )}
          <BottomNav
            onHeightChange={setNavHeight}
            p={p}
            items={[
              { id: "home", label: "Home", icon: "home-outline" },
              { id: "library", label: "Library", icon: "albums-outline" },
              { id: "queue", label: "Publishing", icon: "calendar-outline" },
              { id: "channels", label: "Accounts", icon: "people-outline" },
            ]}
            value={tab === "settings" ? "channels" : tab}
            quickActionRef={quickActionButton}
            onQuickAction={() => setQuickActionsOpen(true)}
            onChange={(v) => {
              if (v === "library" && tab === "library")
                libraryList.current?.scrollToOffset({
                  offset: 0,
                  animated: false,
                });
              else setTab(v as Tab);
            }}
          />
          <QuickActionsSheet
            visible={quickActionsOpen}
            p={p}
            onClose={closeQuickActions}
            onSelect={runQuickAction}
          />
        </>
      )}
      {studioOpen && (
        <NativeMediaStudio
          p={p}
          contents={data.contents}
          screen={studioScreen}
          initialContentId={studioContentId}
          onScreenChange={setStudioScreen}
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
            return item;
          }}
          onOpenPackage={(item) => {
            setStudioOpen(false);
            openPreparedPackage(item);
          }}
        />
      )}
      {!editor && !studioOpen && (error !== "" || progress !== "" || toast) && (
        <AppToast
          p={p}
          bottom={navHeight + 12}
          kind={
            error ? "error" : progress ? "progress" : (toast?.kind ?? "success")
          }
          message={error || progress || toast?.message || ""}
          onDismiss={
            error ? () => setError("") : progress ? undefined : dismissToast
          }
        />
      )}
      {settingsPanel === "appearance" && (
        <StitchActionSheet
          p={p}
          title="Appearance & Language"
          returnFocus={settingsOrigin}
          onClose={() => setSettingsPanel(null)}
          actions={[
            {
              label: "System",
              icon: "dark_mode",
              onPress: () => p.setTheme("system"),
            },
            {
              label: "Light",
              icon: "light_mode",
              onPress: () => p.setTheme("light"),
            },
            {
              label: "Dark",
              icon: "dark_mode",
              onPress: () => p.setTheme("dark"),
            },
            {
              label: "English",
              icon: "translate",
              onPress: () => p.setLanguage("en"),
            },
            {
              label: "Ti?ng Vi?t",
              icon: "translate",
              onPress: () => p.setLanguage("vi"),
            },
          ]}
        />
      )}
      {settingsPanel === "templates" && (
        <StitchActionSheet
          p={p}
          title="Publishing Templates"
          returnFocus={settingsOrigin}
          onClose={() => setSettingsPanel(null)}
          actions={[
            {
              label: "Add template",
              icon: "article",
              onPress: () =>
                setEditor({ kind: "template", name: "", text: "" }),
            },
            ...data.templates.map((template) => ({
              label: template.name,
              icon: "edit_note",
              onPress: () =>
                setEditor({
                  kind: "template",
                  id: template.id,
                  name: template.name,
                  text: template.text,
                }),
            })),
          ]}
        />
      )}
      {(settingsPanel === "backup" ||
        settingsPanel === "storage" ||
        settingsPanel === "privacy") && (
        <Sheet
          p={p}
          title={t(
            settingsPanel === "backup"
              ? "Backup & Restoration"
              : settingsPanel === "storage"
                ? "Storage & Export Destinations"
                : "Privacy & Android Permissions",
          )}
          onClose={() => setSettingsPanel(null)}
          closeDisabled={busy}
        >
          {settingsPanel === "backup" && (
            <>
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
            </>
          )}
          {settingsPanel === "storage" && (
            <>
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
            </>
          )}
          {settingsPanel === "privacy" && (
            <>
              <AdPrivacy
                p={p}
                onError={(message) => showToast(message, "error")}
              />
              <Btn p={p} onPress={() => void Linking.openSettings()}>
                Open Android permissions
              </Btn>
            </>
          )}
        </Sheet>
      )}
      {preparedCaptionOpen && captionFindOpen && (
        <Sheet
          p={p}
          title={p.t("Find and replace")}
          onClose={() => setCaptionFindOpen(false)}
          footer={
            <View style={{ flexDirection: "row", gap: 10 }}>
              <Btn p={p} onPress={() => setCaptionFindOpen(false)}>
                {p.t("Cancel")}
              </Btn>
              <Btn
                p={p}
                primary
                onPress={() => {
                  if (!captionFind) {
                    setError(p.t("Enter text to find."));
                    return;
                  }
                  setError("");
                  updateCaptionDraft(
                    (packageDraft?.caption ?? "")
                      .split(captionFind)
                      .join(captionReplacement),
                  );
                  setCaptionFindOpen(false);
                }}
              >
                {p.t("Replace all")}
              </Btn>
            </View>
          }
        >
          {!!error && <Text style={{ color: p.danger }}>{error}</Text>}
          <Field
            p={p}
            label={p.t("Find")}
            value={captionFind}
            onChangeText={setCaptionFind}
          />
          <Field
            p={p}
            label={p.t("Replace with")}
            value={captionReplacement}
            onChangeText={setCaptionReplacement}
          />
        </Sheet>
      )}
      {switcherOpen && (
        <StitchActionSheet
          p={p}
          title="Quick Account Switcher"
          description={
            data.channels.length
              ? "Switch accounts in the destination app and verify the active account before posting."
              : "No channels added"
          }
          returnFocus={switcherButton}
          onClose={() => setSwitcherOpen(false)}
          actions={data.channels.map((account) => ({
            label:
              (account.username || account.name) + " ? " + account.platform,
            icon: "manage_accounts",
            onPress: () => {
              const task = data.tasks.find(
                (task) =>
                  task.channelId === account.id &&
                  task.status !== "published" &&
                  task.status !== "cancelled",
              );
              const content = data.contents.find(
                (content) => content.id === task?.contentId,
              );
              openPublishingAccount(account, content);
            },
          }))}
        />
      )}
      {inboxOpen && (
        <Sheet p={p} title={t("Smart Inbox")} onClose={closeInbox}>
          <InboxSources
            library={data}
            p={p}
            busy={busy}
            save={persist}
            execute={run}
            pickMedia={pickMediaLibrary}
            scan={scanSources}
          />
        </Sheet>
      )}
      {filtersOpen && (
        <LibraryFilterSheet
          p={p}
          status={status}
          onStatusChange={setStatus}
          category={mediaCategory}
          onCategoryChange={setMediaCategory}
          onSelectItems={() => {
            closeFilters();
            setSelecting(true);
            setSelectedIds([]);
          }}
          channels={data.channels}
          channel={channel}
          onChange={setChannel}
          onClose={closeFilters}
          onClear={() => {
            setChannel("all");
            setStatus("all");
            setMediaCategory("all");
            setQuery("");
          }}
        />
      )}
      {editor && !preparedPackageOpen && (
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
          closeDisabled={busy}
          footer={
            <>
              {error !== "" && (
                <Text accessibilityRole="alert" style={{ color: p.danger }}>
                  {error}
                </Text>
              )}
              <Btn primary p={p} disabled={busy} onPress={saveEditor}>
                {t(busy ? "Saving…" : "Save changes")}
              </Btn>
            </>
          }
        >
          {editor.kind === "content" && (
            <>
              {editor.content.assets.length > 0 &&
              editor.content.assets.every((a) =>
                a.mimeType.startsWith("image/"),
              ) ? (
                <Image
                  source={{ uri: editor.content.assets[0].id }}
                  accessibilityLabel={editor.title}
                  resizeMode="contain"
                  style={{ height: 180, width: "100%", borderRadius: 14 }}
                />
              ) : isManagedMedia(editor.content.mediaAssetId) &&
                new File(editor.content.mediaAssetId).exists ? (
                /\.(mp4|mov)$/i.test(editor.content.sourceFileName) ? (
                  <VideoPreview
                    compact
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
              <Btn p={p} onPress={() => setPreparedPackageOpen(true)}>
                {t("Open content package")}
              </Btn>
              {editor.content.assets.length > 0 &&
                editor.content.assets.every((asset) =>
                  asset.mimeType.startsWith("image/"),
                ) && (
                  <DetailsSection
                    key={`photos-${editor.content.id}`}
                    title="Photos & order"
                    p={p}
                  >
                    <NativeCarousel
                      content={editor.content}
                      p={p}
                      change={(content) => setEditor({ ...editor, content })}
                      replace={(id) => void replacePhoto(id)}
                      busy={busy}
                    />
                  </DetailsSection>
                )}
              {!!editor.content.originalCaptionText && (
                <DetailsSection
                  key={`original-${editor.content.id}`}
                  title="Original caption document"
                  p={p}
                >
                  <Text selectable style={{ color: p.muted }}>
                    {editor.content.originalCaptionText}
                  </Text>
                </DetailsSection>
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
              {editor.caption.trim() !== "" && (
                <Btn
                  p={p}
                  onPress={() =>
                    void run(() =>
                      copy({ ...editor.content, caption: editor.caption }),
                    )
                  }
                >
                  Copy caption
                </Btn>
              )}
              <DetailsSection
                key={`organize-${editor.content.id}`}
                title="Organization & credits"
                p={p}
              >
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
                {field(
                  "Attribution",
                  editor.content.attribution,
                  (attribution) =>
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
              </DetailsSection>
              <DetailsSection
                key={`publishing-${editor.content.id}`}
                title="Publishing & schedule"
                p={p}
              >
                <PublishingOptions
                  p={p}
                  status={editor.content.status}
                  targets={editor.targets}
                  channels={data.channels}
                  schedule={editor.schedule}
                  onStatus={(status) =>
                    setEditor({
                      ...editor,
                      content: { ...editor.content, status },
                    })
                  }
                  onTargets={(targets) => setEditor({ ...editor, targets })}
                  onSchedule={(schedule) => setEditor({ ...editor, schedule })}
                />
              </DetailsSection>
              {(editor.caption.trim() !== "" || data.templates.length > 0) && (
                <DetailsSection
                  key={`caption-${editor.content.id}`}
                  title="Caption tools"
                  p={p}
                >
                  <View
                    style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}
                  >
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
                  {data.templates.length > 0 && (
                    <Heading p={p}>{t("Use a caption template")}</Heading>
                  )}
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
                </DetailsSection>
              )}
              <DetailsSection
                key={`file-${editor.content.id}`}
                title="File actions"
                p={p}
              >
                {editor.content.sourceFileName
                  .toLowerCase()
                  .endsWith(".mp4") && (
                  <NativeMediaInspector
                    uri={editor.content.mediaAssetId}
                    p={p}
                  />
                )}
                <Btn p={p} onPress={() => relink(editor.content)}>
                  {t("Relink media")}
                </Btn>
                <Btn
                  p={p}
                  disabled={busy}
                  onPress={() =>
                    void share({
                      ...editor.content,
                      caption: editor.caption,
                    })
                  }
                >
                  {editor.caption.trim() ? "Copy & share" : "Share media"}
                </Btn>
                <Btn danger p={p} onPress={() => deleteContent(editor.content)}>
                  {t("Delete content")}
                </Btn>
              </DetailsSection>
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
        </Sheet>
      )}
    </SafeAreaView>
  );
}
