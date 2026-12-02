"use client";
import { Carousel } from "../src/carousel";
import { exportFullBackup, inspectFullBackup } from "../src/backup";
import { StorageSummary } from "../src/storage-summary";
import { MediaInspector } from "../src/media-inspector";
import { MediaStudio } from "../src/media-studio";
import { vietnamese } from "@content/core/localization";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  Scissors,
  Clapperboard,
  SlidersHorizontal,
  LayoutGrid,
  List,
  Library,
  CalendarDays,
  ListVideo,
  Users,
  Settings,
  Plus,
  Upload,
  Search,
  Copy,
  ArrowUpRight,
  Play,
  Film,
  Image as ImageIcon,
  CheckCircle2,
  Clock,
  Trash2,
  Pencil,
  HardDrive,
  Download,
  FolderOpen,
  FileText,
  ShieldCheck,
} from "lucide-react";
import {
  classifyChannel,
  contentAssets,
  validateMedia,
  mimeFor,
  parseCaption,
  emptyLibrary,
  demoLibrary,
  validateLibrary,
  channelSchema,
  contentSchema,
  taskSchema,
  matchFiles,
  captionParts,
  fullCaption,
  publishTask,
  type FileEntry,
  type ContentItem,
  type Channel,
  type Match,
  type PublishingTask,
} from "@content/core";
import { unpack, limits } from "@content/core/import-engine";
import { readDocument } from "../src/read-document";
import {
  db,
  loadLibrary,
  saveLibrary,
  commitLibrary,
  assetUrl,
  hashFile,
  thumbnail,
} from "../src/storage";
import type { ReturnTypeOfLibrary } from "../src/types";
import {
  Modal,
  Empty,
  SearchBox,
  download,
  usePreferences,
  useToast,
  useOffline,
} from "../src/ui";
type Section =
  | "processing"
  | "library"
  | "import"
  | "queue"
  | "calendar"
  | "channels"
  | "templates"
  | "settings";
type Editor =
  | {
      kind: "content";
      value: ContentItem;
    }
  | {
      kind: "channel";
      value?: Channel;
    }
  | {
      kind: "publish";
      task: PublishingTask;
    }
  | {
      kind: "template";
      id?: string;
    };
type Reviewed = Match & {
  chosenMedia: string;
  chosenDocument: string;
  caption: string;
  selected: boolean;
  channelId: string;
  error: string;
};
const errorText = (e: unknown) =>
  e instanceof Error ? e.message : "Something went wrong. Try again.";
const vi: Record<string, string> = {
  "Save or discard photo replacements before relinking media.":
    "Lưu hoặc hủy ảnh thay thế trước khi liên kết lại tệp.",
  "Use Replace photo beside each image to preserve the carousel.":
    "Dùng Thay ảnh bên cạnh từng ảnh để giữ nguyên bộ ảnh.",
  "Replacement photos must be 25 MB or smaller.":
    "Ảnh thay thế phải từ 25 MB trở xuống.",
  "Save or discard replacements before adding more than 100 MB.":
    "Lưu hoặc hủy thay đổi trước khi thêm quá 100 MB ảnh thay thế.",
  "Choose a PNG, JPEG or WebP photo.": "Chọn ảnh PNG, JPEG hoặc WebP.",
  "Replacement photo exceeds 40 megapixels.":
    "Ảnh thay thế vượt quá 40 megapixel.",
  "Photo replaced in this draft. Save changes to keep it.":
    "Đã thay ảnh trong bản nháp. Lưu thay đổi để giữ ảnh này.",
  ...vietnamese,
  Library: "Thư viện",
  Import: "Nhập nội dung",
  "Publishing queue": "Hàng chờ đăng",
  Calendar: "Lịch",
  Channels: "Kênh",
  "Caption templates": "Mẫu chú thích",
  Settings: "Cài đặt",
  "Content library": "Thư viện nội dung",
  "Smart Inbox: review, share, then confirm publication.":
    "Nội dung của bạn, sẵn sàng để đăng.",
  "Import content": "Nhập nội dung",
  "All content": "Tất cả",
  Ready: "Sẵn sàng",
  Drafts: "Bản nháp",
  Archived: "Lưu trữ",
  "Copy caption": "Sao chép chú thích",
  "Open details": "Xem chi tiết",
  "All channels": "Tất cả kênh",
  "Search your library…": "Tìm trong thư viện…",
  "Local library": "Thư viện cục bộ",
  "Add channel": "Thêm kênh",
  "Save changes": "Lưu thay đổi",
  Cancel: "Hủy",
  Published: "Đã đăng",
  Pending: "Chờ đăng",
  Scheduled: "Đã lên lịch",
  "Mark as published": "Đánh dấu đã đăng",
  "Your creative workspace": "Không gian sáng tạo của bạn",
  "Add template": "Thêm mẫu",
  "No content yet": "Chưa có nội dung",
  "Import your first video and caption to get started.":
    "Nhập video và chú thích đầu tiên để bắt đầu.",
  "Caption copied": "Đã sao chép chú thích",
};
export default function ContentHub() {
  const [data, setData] = useState<ReturnTypeOfLibrary | null>(null),
    [section, setSection] = useState<Section>("library"),
    [query, setQuery] = useState(""),
    [filter, setFilter] = useState("all"),
    [channelFilter, setChannelFilter] = useState("all"),
    [editor, setEditor] = useState<Editor | null>(null),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [imports, setImports] = useState<Reviewed[]>([]),
    [progress, setProgress] = useState(""),
    [urls, setUrls] = useState<Record<string, string>>({}),
    [previewUrl, setPreviewUrl] = useState(""),
    [layout, setLayout] = useState("grid"),
    [selected, setSelected] = useState<string[]>([]),
    [folderFilter, setFolderFilter] = useState("all");
  const importCancelled = useRef(false);
  const [pendingPhotos, setPendingPhotos] = useState<Record<string, File>>({});
  const photoEditorId = editor?.kind === "content" ? editor.value.id : "";
  useEffect(() => setPendingPhotos({}), [photoEditorId]);
  const latest = useRef<ReturnTypeOfLibrary | null>(null);
  const { theme, setTheme, language, setLanguage } = usePreferences();
  const { notify, toastView } = useToast();
  const offline = useOffline();
  const t = (s: string) => (language === "vi" ? (vi[s] ?? s) : s);
  useEffect(() => {
    loadLibrary()
      .then((d) => {
        const value = d ?? emptyLibrary();
        latest.current = value;
        setData(value);
      })
      .catch((e) => setError(errorText(e)));
    const p = new URLSearchParams(location.search);
    const s = p.get("view");
    if (
      s &&
      [
        "processing",
        "library",
        "import",
        "queue",
        "calendar",
        "channels",
        "templates",
        "settings",
      ].includes(s)
    )
      setSection(s as Section);
    const pop = () =>
      setSection(
        (new URLSearchParams(location.search).get("view") ??
          "library") as Section,
      );
    addEventListener("popstate", pop);
    return () => removeEventListener("popstate", pop);
  }, []);
  useEffect(() => {
    if (!data) return;
    let cancelled = false;
    const made: string[] = [];
    Promise.all(
      data.contents.map(async (c) => {
        const url = await assetUrl(c.thumbnailId || c.mediaAssetId);
        if (url) made.push(url);
        return [c.id, url];
      }),
    ).then((rows) => {
      if (!cancelled) setUrls(Object.fromEntries(rows));
      else made.forEach(URL.revokeObjectURL);
    });
    return () => {
      cancelled = true;
      made.forEach(URL.revokeObjectURL);
    };
  }, [data?.contents]);
  useEffect(() => {
    let cancelled = false;
    let url = "";
    if (editor?.kind === "content" && editor.value.mediaAssetId)
      (pendingPhotos[editor.value.mediaAssetId]
        ? Promise.resolve(
            URL.createObjectURL(pendingPhotos[editor.value.mediaAssetId]),
          )
        : assetUrl(editor.value.mediaAssetId)
      ).then((v) => {
        url = v;
        if (!cancelled) setPreviewUrl(v);
        else if (v) URL.revokeObjectURL(v);
      });
    else setPreviewUrl("");
    return () => {
      cancelled = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, [editor, pendingPhotos]);
  function go(s: Section) {
    setSection(s);
    setError("");
    history.pushState(null, "", `?view=${s}`);
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "instant" });
      document.getElementById("main")?.focus({ preventScroll: true });
    });
  }
  async function persist(value: ReturnTypeOfLibrary) {
    const valid = validateLibrary(value);
    await saveLibrary(valid);
    latest.current = valid;
    setData(valid);
  }
  async function action(fn: () => Promise<void>) {
    setBusy(true);
    setError("");
    try {
      await fn();
    } catch (e) {
      setError(errorText(e));
      notify(errorText(e));
    } finally {
      setBusy(false);
      setProgress("");
    }
  }
  async function copy(c: ContentItem) {
    try {
      await navigator.clipboard.writeText(fullCaption(c));
      notify(t("Caption copied"));
    } catch {
      notify(
        "Allow clipboard access, or select the caption in details and copy it.",
      );
    }
  }
  async function importFiles(files: FileList | File[]) {
    importCancelled.current = false;
    await action(async () => {
      let entries: FileEntry[] = [];
      for (const f of Array.from(files)) {
        if (importCancelled.current)
          throw Error("Import cancelled. Nothing saved.");
        if (f.size > limits.entry)
          throw Error(`${f.name}: file exceeds 250 MB.`);
        const entry = {
          name: f.webkitRelativePath || f.name,
          size: f.size,
          bytes: async () => new Uint8Array(await f.arrayBuffer()),
        };
        if (/\.zip$/i.test(f.name))
          entries.push(...(await unpack(await entry.bytes())));
        else entries.push(entry);
      }
      if (
        entries.length > limits.files ||
        entries.reduce((a, f) => a + f.size, 0) > limits.total
      )
        throw Error("Choose at most 500 files and 1 GB per import.");
      setProgress("Matching filenames and extracting captions…");
      const rows: Reviewed[] = [];
      for (const match of matchFiles(entries)) {
        if (importCancelled.current)
          throw Error("Import cancelled. Nothing saved.");
        let caption = "",
          error = "";
        if (match.documents.length === 1) {
          try {
            caption = await readDocument(match.documents[0]);
          } catch (e) {
            error = errorText(e);
          }
        }
        rows.push({
          ...match,
          chosenMedia:
            match.media.length === 1 || match.carousel
              ? match.media[0].name
              : "",
          chosenDocument:
            match.documents.length === 1 ? match.documents[0].name : "",
          caption,
          selected: match.state === "matched" && !error,
          channelId: classifyChannel(latest.current?.channels ?? [], {
            path: match.media[0]?.name ?? match.key,
            text: caption,
          }).channelId,
          error,
        });
      }
      if (importCancelled.current)
        throw Error("Import cancelled. Nothing saved.");
      setImports(rows);
      setProgress("");
      if (!rows.length)
        throw Error("No supported media or caption documents found.");
    });
  }
  function changeImport(index: number, patch: Partial<Reviewed>) {
    setImports((rows) =>
      rows.map((r, i) => (i === index ? { ...r, ...patch } : r)),
    );
  }
  async function commitImport() {
    importCancelled.current = false;
    await action(async () => {
      if (!latest.current) return;
      let next = structuredClone(latest.current);
      const selected = imports.filter((r) => r.selected);
      if (!selected.length) throw Error("Select at least one item.");
      const assets: {
        id: string;
        blob: Blob;
        name: string;
      }[] = [];
      let added = 0,
        duplicates = 0;
      for (const row of selected) {
        if (importCancelled.current)
          throw Error("Import cancelled. Nothing saved.");
        if (!row.chosenMedia) throw Error(`${row.key}: choose a media file.`);
        if (importCancelled.current)
          throw Error("Import cancelled. Nothing saved.");
        const media = row.carousel
          ? row.media
          : row.media.filter((m) => m.name === row.chosenMedia);
        if (!media.length)
          throw Error("The selected media is no longer available.");
        setProgress(`Preparing ${++added} of ${selected.length}?`);
        const packageAssets = [];
        let thumb: Awaited<ReturnType<typeof thumbnail>> = null,
          thumbnailId = "";
        for (const [index, file] of media.entries()) {
          const bytes = await file.bytes();
          validateMedia(bytes, file.name);
          const hash = await hashFile(bytes),
            id = crypto.randomUUID();
          const blob = new Blob([bytes as BlobPart], {
            type: mimeFor(file.name),
          });
          assets.push({ id, blob, name: file.name });
          packageAssets.push({
            id,
            filename: file.name,
            mimeType: blob.type,
            hash,
          });
          if (index === 0) {
            thumb = blob.type.startsWith("video/")
              ? await thumbnail(blob)
              : { blob, duration: 0 };
            thumbnailId = thumb ? crypto.randomUUID() : "";
            if (thumb)
              assets.push({
                id: thumbnailId,
                blob: thumb.blob,
                name: "thumbnail.jpg",
              });
          }
        }
        const hash = packageAssets
          .map((a) => a.hash)
          .sort()
          .join(":");
        if (next.contents.some((c) => c.hash === hash)) {
          duplicates++;
          continue;
        }
        const at = new Date().toISOString();
        const content = contentSchema.parse({
          id: crypto.randomUUID(),
          title: row.key,
          sourceFileName: packageAssets[0].filename,
          mediaAssetId: packageAssets[0].id,
          assets: packageAssets,
          thumbnailId,
          ...captionParts(row.caption),
          classificationReason: classifyChannel(next.channels, {
            path: media[0].name,
            text: row.caption,
          }).reason,
          status: row.caption.trim() ? "ready" : "draft",
          duration: thumb?.duration ?? 0,
          fileSize: media.reduce((n, f) => n + f.size, 0),
          width: thumb?.width ?? 0,
          height: thumb?.height ?? 0,
          hash,
          createdAt: at,
          updatedAt: at,
          version: 1,
        });
        next = { ...next, contents: [...next.contents, content] };
        if (row.channelId)
          next.tasks.push({
            id: crypto.randomUUID(),
            contentId: content.id,
            channelId: row.channelId,
            status: "pending",
          });
      }
      if (importCancelled.current)
        throw Error("Import cancelled. Nothing saved.");
      await commitLibrary(next, async () => {
        const refs = new Set(
          next.contents.flatMap((c) => [
            ...contentAssets(c).map((a) => a.id),
            c.thumbnailId,
          ]),
        );
        await db.assets.bulkPut(assets.filter((a) => refs.has(a.id)));
      });
      latest.current = next;
      setData(next);
      setImports([]);
      setProgress("");
      go("library");
      notify(
        `${selected.length - duplicates} imported${duplicates ? `, ${duplicates} duplicates skipped` : ""}`,
      );
    });
  }
  async function saveEditor(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget,
      f = Object.fromEntries(new FormData(form));
    await action(async () => {
      if (!editor || !latest.current) return;
      let next = latest.current;
      if (editor.kind === "channel") {
        const c = channelSchema.parse({
          id: editor.value?.id ?? crypto.randomUUID(),
          name: f.name,
          username: f.username,
          platform: f.platform,
          profileUrl: f.profileUrl,
          color: f.color,
          folderMappings: String(f.folderMappings ?? "")
            .split("\n")
            .map((v) => v.trim())
            .filter(Boolean),
          keywords: String(f.keywords ?? "")
            .split(",")
            .map((v) => v.trim())
            .filter(Boolean),
          category: f.category,
          language: f.language,
          notes: f.notes,
        });
        next = {
          ...next,
          channels: [...next.channels.filter((v) => v.id !== c.id), c],
        };
      }
      if (editor.kind === "template") {
        const id = editor.id ?? crypto.randomUUID(),
          name = String(f.name).trim(),
          text = String(f.text);
        if (!name || !text.trim())
          throw Error("Enter a name and template text.");
        next = {
          ...next,
          templates: [
            ...next.templates.filter((x) => x.id !== id),
            { id, name, text },
          ],
        };
      }
      if (editor.kind === "content") {
        const c = contentSchema.parse({
          ...editor.value,
          title: f.title,
          ...captionParts(String(f.caption)),
          originalCaptionText: editor.value.originalCaptionText,
          attribution: f.attribution,
          sourceUrl: f.sourceUrl,
          license: f.license,
          folder: f.folder,
          tags: String(f.tags ?? "")
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          language: f.language,
          status: f.status,
          updatedAt: new Date().toISOString(),
          version: editor.value.version + 1,
        });
        const targets = new FormData(form).getAll("channels").map(String);
        let tasks = [...next.tasks];
        for (const channelId of targets) {
          const task = tasks.find(
            (x) =>
              x.contentId === c.id &&
              x.channelId === channelId &&
              x.status !== "cancelled",
          );
          const scheduledAt = String(f.scheduledAt || "");
          if (task) {
            if (task.status !== "published")
              tasks = tasks.map((x) =>
                x.id === task.id
                  ? taskSchema.parse({
                      ...x,
                      status: scheduledAt ? "scheduled" : "pending",
                      scheduledAt: scheduledAt
                        ? new Date(scheduledAt).toISOString()
                        : undefined,
                    })
                  : x,
              );
          } else
            tasks.push(
              taskSchema.parse({
                id: crypto.randomUUID(),
                contentId: c.id,
                channelId,
                status: scheduledAt ? "scheduled" : "pending",
                scheduledAt: scheduledAt
                  ? new Date(scheduledAt).toISOString()
                  : undefined,
              }),
            );
        }
        tasks = tasks.map((x) =>
          x.contentId === c.id &&
          !targets.includes(x.channelId) &&
          x.status !== "published"
            ? { ...x, status: "cancelled" }
            : x,
        );
        next = {
          ...next,
          contents: next.contents.map((x) => (x.id === c.id ? c : x)),
          tasks,
        };
      }
      if (editor.kind === "publish")
        next = publishTask(
          next,
          editor.task.id,
          f.confirm === "on",
          String(f.url),
        );
      if (editor.kind === "content" && Object.keys(pendingPhotos).length) {
        const valid = validateLibrary(next);
        const references = new Set(
          valid.contents.flatMap((c) => [
            ...contentAssets(c).map((a) => a.id),
            c.thumbnailId,
          ]),
        );
        await commitLibrary(valid, async () => {
          await db.assets.bulkPut(
            Object.entries(pendingPhotos)
              .filter(([id]) => references.has(id))
              .map(([id, file]) => ({ id, blob: file, name: file.name })),
          );
        });
        latest.current = valid;
        setData(valid);
      } else await persist(next);
      setEditor(null);
      notify(
        editor.kind === "publish" ? "Publishing history updated" : "Saved",
      );
    });
  }
  async function removeContent(c: ContentItem) {
    if (
      !confirm(
        `Delete “${c.title}” and its local media? Publishing history for this item is also removed.`,
      )
    )
      return;
    await action(async () => {
      const d = latest.current!;
      const next = {
        ...d,
        contents: d.contents.filter((v) => v.id !== c.id),
        tasks: d.tasks.filter((v) => v.contentId !== c.id),
      };
      await commitLibrary(next, async () => {
        await db.assets.bulkDelete(
          [...contentAssets(c).map((a) => a.id), c.thumbnailId].filter(Boolean),
        );
      });
      latest.current = next;
      setData(next);
      setEditor(null);
      notify("Content deleted");
    });
  }
  async function share(c: ContentItem, taskId?: string) {
    await action(async () => {
      const assets = await Promise.all(
        contentAssets(c).map((a) => db.assets.get(a.id)),
      );
      if (!assets.length || assets.some((a) => !a))
        throw Error("Media is missing. Relink a file in content details.");
      let copied = true;
      try {
        await navigator.clipboard.writeText(fullCaption(c));
      } catch {
        copied = false;
      }
      const files = assets.map(
        (a) => new File([a!.blob], a!.name, { type: a!.blob.type }),
      );
      let shared = false;
      if (navigator.canShare?.({ files })) {
        try {
          await navigator.share({ files, title: c.title });
          shared = true;
        } catch (e) {
          if (e instanceof DOMException && e.name === "AbortError")
            throw Error("Sharing cancelled. Publication was not confirmed.");
        }
      }
      if (!shared && assets.length === 1)
        download(assets[0]!.name, assets[0]!.blob);
      else if (!shared) {
        const { default: JSZip } = await import("jszip");
        const zip = new JSZip();
        assets.forEach((a, i) =>
          zip.file(
            `${String(i + 1).padStart(2, "0")}-${a!.name.split("/").pop()}`,
            a!.blob,
          ),
        );
        download(
          "content-hub-carousel.zip",
          await zip.generateAsync({ type: "blob" }),
        );
      }
      if (taskId)
        await persist({
          ...latest.current!,
          tasks: latest.current!.tasks.map((task) =>
            task.id === taskId && task.status !== "published"
              ? {
                  ...task,
                  preparedAt: new Date().toISOString(),
                  publishingText: fullCaption(c),
                }
              : task,
          ),
        });
      notify(
        copied
          ? "Caption copied. Check your target account before posting."
          : "Media prepared. Copy publishing text from content details before posting.",
      );
    });
  }
  async function relink(c: ContentItem, file: File) {
    if (c.assets.length > 1) {
      notify(
        t("Use Replace photo beside each image to preserve the carousel."),
      );
      return;
    }
    await action(async () => {
      if (Object.keys(pendingPhotos).length)
        throw Error(
          t("Save or discard photo replacements before relinking media."),
        );
      if (file.size > limits.entry) throw Error("Media exceeds 250 MB.");
      const id = crypto.randomUUID(),
        bytes = new Uint8Array(await file.arrayBuffer());
      validateMedia(bytes, file.name);
      const thumb = file.type.startsWith("video")
          ? await thumbnail(file)
          : { blob: file, duration: 0 },
        tid = thumb ? crypto.randomUUID() : "";
      const next = {
        ...latest.current!,
        contents: latest.current!.contents.map((x) =>
          x.id === c.id
            ? {
                ...x,
                assets: [],
                mediaAssetId: id,
                thumbnailId: tid,
                hash: "",
                sourceFileName: file.name,
                duration: thumb?.duration ?? 0,
              }
            : x,
        ),
      };
      await commitLibrary(next, async () => {
        await db.assets.put({ id, blob: file, name: file.name });
        if (thumb)
          await db.assets.put({
            id: tid,
            blob: thumb.blob,
            name: "thumbnail.jpg",
          });
      });
      latest.current = next;
      setData(next);
      setEditor(null);
      notify("Media relinked");
    });
  }
  async function replacePhoto(contentId: string, assetId: string, file: File) {
    await action(async () => {
      if (file.size > 25 * 1024 * 1024)
        throw Error(t("Replacement photos must be 25 MB or smaller."));
      if (
        Object.entries(pendingPhotos).reduce(
          (size, [id, photo]) => size + (id === assetId ? 0 : photo.size),
          file.size,
        ) >
        100 * 1024 * 1024
      )
        throw Error(
          t("Save or discard replacements before adding more than 100 MB."),
        );
      const mimeType = mimeFor(file.name);
      if (!mimeType.startsWith("image/"))
        throw Error(t("Choose a PNG, JPEG or WebP photo."));
      const bytes = new Uint8Array(await file.arrayBuffer());
      validateMedia(bytes, file.name);
      const bitmap = await createImageBitmap(file);
      const dimensions = { width: bitmap.width, height: bitmap.height };
      try {
        if (bitmap.width * bitmap.height > 40_000_000)
          throw Error(t("Replacement photo exceeds 40 megapixels."));
      } finally {
        bitmap.close();
      }
      const id = crypto.randomUUID(),
        hash = await hashFile(bytes);
      const snapshot =
        editor?.kind === "content" && editor.value.id === contentId
          ? editor.value
          : undefined;
      if (!snapshot?.assets.some((a) => a.id === assetId))
        throw Error("Photo changed. Reopen content details.");
      const sizes = await Promise.all(
        snapshot.assets.map(async (a) =>
          a.id === assetId
            ? file.size
            : (pendingPhotos[a.id]?.size ??
              (await db.assets.get(a.id))?.blob.size),
        ),
      );
      const totalSize = sizes.every((size) => size !== undefined)
        ? sizes.reduce<number>((sum, size) => sum + (size ?? 0), 0)
        : 0;
      const photo = new File([file], file.name, {
        type: mimeType,
        lastModified: file.lastModified,
      });
      setPendingPhotos((previous) => {
        const next = { ...previous, [id]: photo };
        delete next[assetId];
        return next;
      });
      setEditor((previous) => {
        if (
          previous?.kind !== "content" ||
          previous.value.id !== contentId ||
          !previous.value.assets.some((a) => a.id === assetId)
        )
          return previous;
        const assets = previous.value.assets.map((a) =>
          a.id === assetId ? { id, filename: file.name, mimeType, hash } : a,
        );
        return {
          kind: "content",
          value: {
            ...previous.value,
            assets,
            mediaAssetId: assets[0].id,
            sourceFileName: assets[0].filename,
            thumbnailId: assets[0].id,
            hash: assets
              .map((a) => a.hash)
              .sort()
              .join(":"),
            fileSize: totalSize,
            width:
              previous.value.assets[0].id === assetId
                ? dimensions.width
                : previous.value.width,
            height:
              previous.value.assets[0].id === assetId
                ? dimensions.height
                : previous.value.height,
          },
        };
      });
      notify(t("Photo replaced in this draft. Save changes to keep it."));
    });
  }
  if (!data)
    return (
      <main className="main">
        <div className="brand" translate="no">
          <Clapperboard aria-hidden="true" />
          {t("Content Hub")}
        </div>
        <p className={error ? "error" : "muted"}>
          {error || t("Opening your library…")}
        </p>
        {!error && (
          <div className="skeleton-grid" aria-hidden="true">
            <div className="skeleton" />
            <div className="skeleton" />
            <div className="skeleton" />
          </div>
        )}
      </main>
    );
  const nav = [
    ["library", "Library", Library],
    ["import", "Import", Upload],
    ["queue", "Publishing queue", ListVideo],
    ["calendar", "Calendar", CalendarDays],
    ["channels", "Channels", Users],
    ["templates", "Caption templates", FileText],
    ["processing", "Media studio", Scissors],
    ["settings", "Settings", Settings],
  ] as const;
  const contents = data.contents.filter(
    (c) =>
      (folderFilter === "all" || c.folder === folderFilter) &&
      (filter === "all" ||
        c.status === (filter === "drafts" ? "draft" : filter) ||
        (filter === "missing-caption" && !c.caption.trim()) ||
        (filter === "unclassified" &&
          !data.tasks.some(
            (t) => t.contentId === c.id && t.status !== "cancelled",
          )) ||
        (filter === "published" &&
          data.tasks.some(
            (t) => t.contentId === c.id && t.status === "published",
          ))) &&
      [c.title, c.caption, c.folder, ...c.tags, ...c.hashtags]
        .join(" ")
        .toLocaleLowerCase()
        .includes(query.toLocaleLowerCase()) &&
      (channelFilter === "all" ||
        data.tasks.some(
          (x) =>
            x.contentId === c.id &&
            x.channelId === channelFilter &&
            x.status !== "cancelled",
        )),
  );
  const currentContent = editor?.kind === "content" ? editor.value : null;
  return (
    <div className="app">
      <a className="skip" href="#main">
        {t("Skip to content")}
      </a>
      <aside className="sidebar">
        <div className="brand" translate="no">
          <div className="brandmark">
            <Clapperboard size={21} aria-hidden="true" />
          </div>
          {t("Content Hub")}
        </div>
        <nav aria-label={t("Main navigation")}>
          {nav.map(([id, label, Icon]) => (
            <a
              href={`?view=${id}`}
              key={id}
              className={"navlink " + (section === id ? "active" : "")}
              aria-current={section === id ? "page" : undefined}
              onClick={(e) => {
                if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0)
                  return;
                e.preventDefault();
                go(id);
              }}
            >
              <Icon size={19} aria-hidden="true" />
              {t(label)}
              {id === "library" && (
                <span className="count">{data.contents.length}</span>
              )}
            </a>
          ))}
          <details className="nav-overflow">
            <summary>{t("More")}</summary>
            <div>
              {nav.slice(4).map(([id, label, Icon]) => (
                <a
                  key={id}
                  href={`?view=${id}`}
                  className="navlink"
                  onClick={(e) => {
                    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0)
                      return;
                    e.preventDefault();
                    go(id);
                    e.currentTarget.closest("details")?.removeAttribute("open");
                  }}
                >
                  <Icon size={18} aria-hidden="true" />
                  {t(label)}
                </a>
              ))}
            </div>
          </details>
        </nav>
        <div className="sidebar-bottom">
          <div className="privacy">
            <div className="row">
              <HardDrive size={17} aria-hidden="true" />
              <strong>{t("Your files stay yours.")}</strong>
            </div>
            <p className="muted" style={{ marginTop: 7 }}>
              {t("Local processing. No uploads. No account connection needed.")}
            </p>
          </div>
          <div className="row" style={{ padding: "0 10px" }}>
            <div className="avatar sm">{t("P")}</div>
            <div>
              <strong style={{ fontSize: 13 }}>
                {t("Personal workspace")}
              </strong>
              <p className="muted" style={{ fontSize: 12 }}>
                {t("Made for your next idea")}
              </p>
            </div>
          </div>
        </div>
      </aside>
      <div className="workspace">
        <header className="topbar">
          <span className="breadcrumb">
            {t("Your creative workspace")} /{" "}
            {t(nav.find((n) => n[0] === section)?.[1] ?? "Library")}
          </span>
          <span className="mobile-brand" translate="no">
            <Clapperboard size={20} aria-hidden="true" />
            {t("Content Hub")}
          </span>
          <div className="row">
            <span className="badge good">
              <HardDrive size={13} aria-hidden="true" />
              {offline ? "Offline" : t("Local library")}
            </span>
          </div>
        </header>
        <main className="main" id="main" tabIndex={-1}>
          <div hidden={section !== "processing"}>
            <MediaStudio
              contents={data.contents}
              t={t}
              onSave={async (item, assets) => {
                const next = validateLibrary({
                  ...latest.current!,
                  contents: [...latest.current!.contents, item],
                });
                await commitLibrary(next, async () => {
                  await db.assets.bulkPut(assets);
                });
                latest.current = next;
                setData(next);
                notify(t("Processed copy saved"));
              }}
            />
          </div>
          <div
            className="row between pagehead"
            hidden={section === "processing"}
          >
            <div>
              <h1>
                {section === "library"
                  ? t("Content library")
                  : t(nav.find((n) => n[0] === section)?.[1] ?? "Library")}
              </h1>
              <p>
                {section === "library"
                  ? t("Smart Inbox: review, share, then confirm publication.")
                  : section === "import"
                    ? "Bring your videos and captions together."
                    : section === "queue"
                      ? "One task for each channel. You stay in control."
                      : section === "calendar"
                        ? "A little planning for your next post."
                        : section === "channels"
                          ? "The right content, for the right audience."
                          : section === "templates"
                            ? "Start with the words you use most."
                            : "Make this space your own."}
              </p>
            </div>
            {section === "library" ? (
              <button className="primary" onClick={() => go("import")}>
                <Plus size={17} aria-hidden="true" />
                {t("Import content")}
              </button>
            ) : section === "channels" ? (
              <button
                className="primary"
                onClick={() => {
                  setError("");
                  setEditor({ kind: "channel" });
                }}
              >
                <Plus size={17} aria-hidden="true" />
                {t("Add channel")}
              </button>
            ) : section === "templates" ? (
              <button
                className="primary"
                onClick={() => {
                  setError("");
                  setEditor({ kind: "template" });
                }}
              >
                <Plus size={17} aria-hidden="true" />
                {t("Add template")}
              </button>
            ) : null}
          </div>
          {error && (
            <div className="notice" role="alert">
              <p className="error">{error}</p>
            </div>
          )}
          {section === "library" && (
            <>
              <div className="studio-summary">
                <div>
                  <strong>{data.contents.length}</strong>
                  {t("in library")}
                </div>
                <div>
                  <strong>
                    {data.contents.filter((c) => c.status === "ready").length}
                  </strong>
                  {t("ready to publish")}
                </div>
                <div>
                  <strong>
                    {
                      data.tasks.filter((task) => task.status === "scheduled")
                        .length
                    }
                  </strong>
                  {t("scheduled")}
                </div>
              </div>
              <div
                className="row between wrap library-tabs"
                style={{ marginBottom: 22 }}
              >
                <div className="filters" style={{ padding: 0 }}>
                  {[
                    ["all", "All content"],
                    ["ready", "Ready"],
                    ["drafts", "Drafts"],
                    ["missing-caption", "Missing captions"],
                    ["unclassified", "Unclassified"],
                    ["published", "Published"],
                    ["archived", "Archived"],
                  ].map(([id, label]) => (
                    <button
                      key={id}
                      className={filter === id ? "selected" : ""}
                      onClick={() => setFilter(id)}
                    >
                      {t(label)}
                      <span className="badge">
                        {id === "all"
                          ? data.contents.length
                          : data.contents.filter(
                              (c) =>
                                c.status === (id === "drafts" ? "draft" : id) ||
                                (id === "missing-caption" &&
                                  !c.caption.trim()) ||
                                (id === "unclassified" &&
                                  !data.tasks.some(
                                    (t) =>
                                      t.contentId === c.id &&
                                      t.status !== "cancelled",
                                  )) ||
                                (id === "published" &&
                                  data.tasks.some(
                                    (t) =>
                                      t.contentId === c.id &&
                                      t.status === "published",
                                  )),
                            ).length}
                      </span>
                    </button>
                  ))}
                </div>
                <label className="sr-only">
                  {t("Filter channel")}
                  <select
                    aria-label={t("Filter channel")}
                    value={channelFilter}
                    onChange={(e) => setChannelFilter(e.target.value)}
                    style={{ width: "auto" }}
                    name="filter-channel"
                  >
                    <option value="all">{t("All channels")}</option>
                    {data.channels.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div
                className="row between wrap library-toolbar"
                style={{ marginBottom: 24 }}
              >
                <SearchBox
                  value={query}
                  onChange={setQuery}
                  placeholder={t("Search your library…")}
                />
                <small>
                  {contents.length} {t("items")}
                </small>
              </div>
              <div className="library-tools directory-tools">
                <label className="check-label">
                  <input
                    type="checkbox"
                    checked={
                      contents.length > 0 &&
                      contents.every((c) => selected.includes(c.id))
                    }
                    onChange={(e) =>
                      setSelected(
                        e.target.checked ? contents.map((c) => c.id) : [],
                      )
                    }
                    name="input"
                  />
                  {selected.length
                    ? `${selected.length} ${t("selected")}`
                    : t("Select content")}
                </label>
                <label
                  className={
                    "category-filter folder-filter " +
                    (!data.contents.some((c) => c.folder) ? "no-folders" : "")
                  }
                >
                  {t("Folder")}
                  <select
                    value={folderFilter}
                    onChange={(e) => setFolderFilter(e.target.value)}
                    name="folder"
                  >
                    <option value="all">{t("All folders")}</option>
                    {[
                      ...new Set(
                        data.contents.map((c) => c.folder).filter(Boolean),
                      ),
                    ].map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="view-switch">
                  <button
                    className={
                      layout === "grid" ? "icon selected" : "icon ghost"
                    }
                    aria-label={t("Grid view")}
                    aria-pressed={layout === "grid"}
                    onClick={() => setLayout("grid")}
                  >
                    <Library size={17} aria-hidden="true" />
                  </button>
                  <button
                    className={
                      layout === "list" ? "icon selected" : "icon ghost"
                    }
                    aria-label={t("List view")}
                    aria-pressed={layout === "list"}
                    onClick={() => setLayout("list")}
                  >
                    <List size={17} aria-hidden="true" />
                  </button>
                </div>
              </div>
              {selected.length > 0 && (
                <div className="bulkbar">
                  <strong>
                    {selected.length} {t("selected")}
                  </strong>
                  {["ready", "draft", "archived"].map((status) => (
                    <button
                      key={status}
                      disabled={busy}
                      onClick={() =>
                        action(async () => {
                          await persist({
                            ...latest.current!,
                            contents: latest.current!.contents.map((c) =>
                              selected.includes(c.id)
                                ? {
                                    ...c,
                                    status: status as ContentItem["status"],
                                    updatedAt: new Date().toISOString(),
                                    version: c.version + 1,
                                  }
                                : c,
                            ),
                          });
                          setSelected([]);
                        })
                      }
                    >
                      {t(
                        status === "archived"
                          ? "Archive"
                          : status === "ready"
                            ? "Mark ready"
                            : "Move to drafts",
                      )}
                    </button>
                  ))}
                </div>
              )}
              <div
                className={
                  "grid content-grid " + (layout === "list" ? "media-list" : "")
                }
              >
                {contents.map((c) => (
                  <article className="card media-card" key={c.id}>
                    <label className="content-selection">
                      <input
                        type="checkbox"
                        aria-label={`${t("Select")} ${c.title}`}
                        checked={selected.includes(c.id)}
                        onChange={(e) =>
                          setSelected((ids) =>
                            e.target.checked
                              ? [...ids, c.id]
                              : ids.filter((id) => id !== c.id),
                          )
                        }
                        name="input"
                      />
                    </label>
                    <button
                      className="thumbnail ghost"
                      aria-label={`Preview ${c.title}`}
                      onClick={() => {
                        setError("");
                        setEditor({ kind: "content", value: c });
                      }}
                      style={{
                        width: "100%",
                        padding: 0,
                        border: 0,
                        borderRadius: 0,
                      }}
                    >
                      {urls[c.id] ? (
                        c.thumbnailId ||
                        !c.sourceFileName.toLowerCase().endsWith(".mp4") ? (
                          <img
                            src={urls[c.id]}
                            width={360}
                            height={225}
                            alt={c.title}
                          />
                        ) : (
                          <video
                            src={urls[c.id]}
                            preload="metadata"
                            aria-label={c.title}
                          />
                        )
                      ) : (
                        <span className="placeholder">
                          <Film size={35} aria-hidden="true" />
                          <span>
                            {t(
                              c.mediaAssetId
                                ? "Media unavailable · relink in details"
                                : "Example · add your own media",
                            )}
                          </span>
                        </span>
                      )}
                      <span className="duration">
                        {contentAssets(c).length > 1
                          ? `${contentAssets(c).length} photos`
                          : /\.(mp4|mov)$/i.test(c.sourceFileName)
                            ? `${Math.floor(c.duration / 60)}:${String(Math.round(c.duration % 60)).padStart(2, "0")}`
                            : "Photo"}
                      </span>
                    </button>
                    <div className="media-body">
                      <div className="media-title">
                        <h3>{c.title}</h3>
                        <span
                          className={
                            "badge " + (c.status === "ready" ? "good" : "")
                          }
                        >
                          {c.status}
                        </span>
                      </div>
                      <div className="row wrap">
                        {data.tasks
                          .filter(
                            (x) =>
                              x.contentId === c.id && x.status !== "cancelled",
                          )
                          .map((task) => {
                            const ch = data.channels.find(
                              (x) => x.id === task.channelId,
                            )!;
                            return (
                              <span
                                className="row"
                                key={task.id}
                                style={{ fontSize: 12, gap: 7 }}
                              >
                                <span
                                  className="avatar sm"
                                  style={{
                                    background: ch.color + "20",
                                    color: ch.color,
                                  }}
                                >
                                  {ch.name.slice(0, 1)}
                                </span>
                                {ch.name}
                                {task.status === "published" && (
                                  <CheckCircle2 size={13} aria-hidden="true" />
                                )}
                              </span>
                            );
                          })}
                      </div>
                      <p className="caption-preview">
                        {c.caption || "Add a caption to get this ready."}
                      </p>
                      <div className="card-footer">
                        <button onClick={() => copy(c)}>
                          <Copy size={14} aria-hidden="true" />
                          {t("Copy caption")}
                        </button>
                        <button
                          className="ghost"
                          onClick={() => {
                            setError("");
                            setEditor({ kind: "content", value: c });
                          }}
                        >
                          {t("Open details")}
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
                {!contents.length && (
                  <Empty
                    title={t("No content yet")}
                    description={t(
                      "Import your first video and caption to get started.",
                    )}
                  >
                    <button className="primary" onClick={() => go("import")}>
                      <Upload size={16} aria-hidden="true" />
                      {t("Import content")}
                    </button>
                    <button
                      className="ghost"
                      disabled={busy}
                      onClick={() =>
                        action(async () => {
                          if (data.contents.length)
                            throw Error(
                              "Clear your library before loading examples.",
                            );
                          await persist(demoLibrary());
                        })
                      }
                    >
                      {t("Explore synthetic examples")}
                    </button>
                  </Empty>
                )}
              </div>
            </>
          )}
          {section === "import" && busy && (
            <button
              onClick={() => {
                importCancelled.current = true;
                setProgress("Cancelling import…");
              }}
            >
              {t("Cancel import")}
            </button>
          )}
          {section === "import" && (
            <div className="stack">
              <div
                className="dropzone"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (!busy) importFiles(e.dataTransfer.files);
                }}
              >
                <div className="avatar">
                  <FolderOpen size={25} aria-hidden="true" />
                </div>
                <h2>{t("Videos meet their captions.")}</h2>
                <p className="muted">
                  {t(
                    "Choose matching MP4 + DOCX or TXT files, images, or a ZIP.",
                  )}
                </p>
                <label>
                  {t("Choose files")}
                  <input
                    aria-label={t("Choose import files")}
                    type="file"
                    multiple
                    accept=".mp4,.docx,.txt,.png,.jpg,.jpeg,.zip"
                    disabled={busy}
                    onChange={(e) => {
                      if (e.target.files) importFiles(e.target.files);
                    }}
                    name="choose-files"
                  />
                </label>
                <label>
                  {t("Or select a folder")}
                  <input
                    type="file"
                    multiple
                    {...{ webkitdirectory: "" }}
                    disabled={busy}
                    onChange={(e) => {
                      if (e.target.files) importFiles(e.target.files);
                    }}
                    name="or-select-a-folder"
                  />
                </label>
                <small>
                  {t(
                    "Up to 500 files \u00B7 250 MB each \u00B7 1 GB total \u00B7 Documents up to 10 MB",
                  )}
                </small>
              </div>
              {progress && (
                <p className="progress" role="status">
                  {progress}
                </p>
              )}
              {!!imports.length && (
                <section className="card stack">
                  <div className="row between">
                    <h2>{t("Review your import")}</h2>
                    <small>
                      {imports.filter((r) => r.selected).length}
                      {t("selected")}
                    </small>
                  </div>
                  <p className="muted">
                    {t(
                      "Ambiguous matches stay unselected. Choose the correct media and caption before saving.",
                    )}
                  </p>
                  {imports.map((row, index) => (
                    <div
                      key={row.key}
                      className="stack"
                      style={{
                        borderTop: "1px solid var(--border)",
                        paddingTop: 18,
                      }}
                    >
                      <div className="row wrap">
                        <label className="row grow">
                          <input
                            style={{ width: 18 }}
                            type="checkbox"
                            checked={row.selected}
                            onChange={(e) =>
                              changeImport(index, {
                                selected: e.target.checked,
                              })
                            }
                            name="input"
                          />
                          {row.key}
                        </label>
                        <span className="badge">{row.state}</span>
                      </div>
                      <p className="muted">
                        {row.carousel
                          ? `${row.media.length} photos in filename order. `
                          : ""}
                        {
                          classifyChannel(data.channels, {
                            path: row.media[0]?.name ?? row.key,
                            text: row.caption,
                          }).reason
                        }
                      </p>
                      <div className="formgrid">
                        <label>
                          {t("Media")}
                          <select
                            disabled={!!row.carousel}
                            value={row.chosenMedia}
                            onChange={(e) =>
                              changeImport(index, {
                                chosenMedia: e.target.value,
                              })
                            }
                            name="media"
                          >
                            <option value="">{t("Select media")}</option>
                            {row.media.map((f) => (
                              <option key={f.name} value={f.name}>
                                {f.name}
                              </option>
                            ))}
                          </select>
                        </label>
                        <label>
                          {t("Caption file")}
                          <select
                            value={row.chosenDocument}
                            onChange={(e) => {
                              const name = e.target.value;
                              changeImport(index, { chosenDocument: name });
                              const file = row.documents.find(
                                (f) => f.name === name,
                              );
                              if (file)
                                readDocument(file)
                                  .then((caption) =>
                                    changeImport(index, { caption, error: "" }),
                                  )
                                  .catch((e) =>
                                    changeImport(index, {
                                      error: errorText(e),
                                    }),
                                  );
                            }}
                            name="caption-file"
                          >
                            <option value="">{t("Write manually")}</option>
                            {row.documents.map((f) => (
                              <option key={f.name} value={f.name}>
                                {f.name}
                              </option>
                            ))}
                          </select>
                        </label>
                        <label>
                          {t("Target channel")}
                          <select
                            value={row.channelId}
                            onChange={(e) =>
                              changeImport(index, { channelId: e.target.value })
                            }
                            name="target-channel"
                          >
                            <option value="">{t("Assign later")}</option>
                            {data.channels.map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.name}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>
                      <label>
                        {t("Caption")}
                        <textarea
                          value={row.caption}
                          onChange={(e) =>
                            changeImport(index, { caption: e.target.value })
                          }
                          name="caption"
                        />
                      </label>
                      {row.error && <p className="error">{row.error}</p>}
                    </div>
                  ))}
                  <button
                    className="primary"
                    disabled={busy}
                    onClick={commitImport}
                  >
                    {t(busy ? "Importing…" : "Save selected content")}
                  </button>
                </section>
              )}
            </div>
          )}
          {(section === "queue" || section === "calendar") && (
            <div className="stack">
              {data.tasks
                .filter(
                  (task) =>
                    task.status !== "cancelled" &&
                    (section !== "calendar" || task.status === "scheduled"),
                )
                .sort((a, b) =>
                  (a.scheduledAt ?? "").localeCompare(b.scheduledAt ?? ""),
                )
                .map((task) => {
                  const c = data.contents.find((c) => c.id === task.contentId)!,
                    ch = data.channels.find((ch) => ch.id === task.channelId)!;
                  return (
                    <article
                      className={
                        section === "calendar" ? "calendar-day" : "card"
                      }
                      key={task.id}
                    >
                      <div className="row wrap between">
                        <div className="row">
                          <div className="avatar">
                            <Film size={21} aria-hidden="true" />
                          </div>
                          <div>
                            <h3>{c.title}</h3>
                            <small>
                              {ch.name} · {ch.platform}
                            </small>
                          </div>
                        </div>
                        <span
                          className={
                            "badge " +
                            (task.status === "published" ? "good" : "")
                          }
                        >
                          {t(
                            task.status === "published"
                              ? "Published"
                              : task.status === "scheduled"
                                ? "Scheduled"
                                : "Pending",
                          )}
                        </span>
                      </div>
                      {task.scheduledAt && (
                        <p className="muted" style={{ marginTop: 14 }}>
                          {new Intl.DateTimeFormat(language, {
                            dateStyle: "medium",
                            timeStyle: "short",
                          }).format(new Date(task.scheduledAt))}
                        </p>
                      )}
                      {task.publishedAt && (
                        <p className="muted" style={{ marginTop: 14 }}>
                          {t("Published")}{" "}
                          {new Intl.DateTimeFormat(language, {
                            dateStyle: "medium",
                          }).format(new Date(task.publishedAt))}
                        </p>
                      )}
                      {!!task.publishingText && (
                        <details>
                          <summary>{t("Prepared publishing text")}</summary>
                          <p style={{ whiteSpace: "pre-wrap" }}>
                            {task.publishingText}
                          </p>
                        </details>
                      )}
                      <div className="row wrap" style={{ marginTop: 18 }}>
                        <button onClick={() => copy(c)}>
                          <Copy size={14} aria-hidden="true" />
                          {t("Copy caption")}
                        </button>
                        <button
                          disabled={busy}
                          onClick={() => share(c, task.id)}
                        >
                          <Upload size={14} aria-hidden="true" />
                          {t("Share media")}
                        </button>
                        <a
                          href={
                            ch.profileUrl ||
                            {
                              TikTok: "https://www.tiktok.com/",
                              YouTube: "https://www.youtube.com/",
                              Instagram: "https://www.instagram.com/",
                              Other: "https://www.tiktok.com/",
                            }[ch.platform]
                          }
                          target="_blank"
                          rel="noreferrer"
                        >
                          {t("Open")}
                          {ch.platform}
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                        {task.status !== "published" && (
                          <button
                            className="primary"
                            onClick={() => {
                              setError("");
                              setEditor({ kind: "publish", task });
                            }}
                          >
                            <CheckCircle2 size={15} aria-hidden="true" />
                            {t("Mark as published")}
                          </button>
                        )}
                        <button
                          className="ghost"
                          onClick={() => {
                            setError("");
                            setEditor({ kind: "content", value: c });
                          }}
                        >
                          {t("Edit / schedule")}
                        </button>
                      </div>
                    </article>
                  );
                })}
              {!data.tasks.some(
                (task) =>
                  task.status !== "cancelled" &&
                  (section !== "calendar" || task.status === "scheduled"),
              ) && (
                <Empty
                  title={t(
                    section === "calendar"
                      ? "Your calendar is clear"
                      : "Nothing in the queue",
                  )}
                  description={t(
                    "Assign a channel and optional schedule in content details.",
                  )}
                />
              )}
            </div>
          )}
          {section === "channels" && (
            <div className="grid">
              {data.channels.map((c) => (
                <article className="card stack" key={c.id}>
                  <div className="row">
                    <div
                      className="avatar"
                      style={{ background: c.color + "20", color: c.color }}
                    >
                      {c.name.slice(0, 1)}
                    </div>
                    <div className="grow">
                      <h3>{c.name}</h3>
                      <p className="muted">{c.username}</p>
                    </div>
                    <span className="badge">{c.platform}</span>
                  </div>
                  <small>
                    {
                      data.tasks.filter(
                        (x) => x.channelId === c.id && x.status === "published",
                      ).length
                    }{" "}
                    {t("published \u00B7")}{" "}
                    {
                      data.tasks.filter(
                        (x) =>
                          x.channelId === c.id &&
                          ["pending", "scheduled"].includes(x.status),
                      ).length
                    }{" "}
                    {t("in queue")}
                  </small>
                  <div className="card-footer">
                    <button
                      onClick={() => {
                        setEditor({ kind: "channel", value: c });
                        setError("");
                      }}
                    >
                      <Pencil size={14} aria-hidden="true" />
                      {t("Edit channel")}
                    </button>
                    <button
                      className="icon ghost danger"
                      aria-label={`Delete ${c.name}`}
                      onClick={() => {
                        if (
                          confirm(
                            "Delete this channel and its publishing tasks?",
                          )
                        )
                          action(async () =>
                            persist({
                              ...latest.current!,
                              channels: latest.current!.channels.filter(
                                (x) => x.id !== c.id,
                              ),
                              tasks: latest.current!.tasks.filter(
                                (x) => x.channelId !== c.id,
                              ),
                            }),
                          );
                      }}
                    >
                      <Trash2 size={15} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
              {!data.channels.length && (
                <Empty
                  title={t("Every audience starts somewhere")}
                  description={t(
                    "Add a channel to organize your publishing queue.",
                  )}
                />
              )}
            </div>
          )}
          {section === "templates" && (
            <div className="grid">
              {data.templates.map((v) => (
                <article className="card stack" key={v.id}>
                  <h3>{v.name}</h3>
                  <p style={{ whiteSpace: "pre-wrap" }}>{v.text}</p>
                  <div className="card-footer">
                    <button
                      onClick={() =>
                        navigator.clipboard
                          .writeText(v.text)
                          .then(() => notify("Template copied"))
                          .catch(() =>
                            notify("Clipboard permission is required."),
                          )
                      }
                    >
                      <Copy size={14} aria-hidden="true" />
                      {t("Copy")}
                    </button>
                    <button
                      onClick={() => {
                        setEditor({ kind: "template", id: v.id });
                        setError("");
                      }}
                    >
                      {t("Edit")}
                    </button>
                    <button
                      className="icon ghost danger"
                      aria-label={t("Delete template")}
                      onClick={() => {
                        if (confirm("Delete this template?"))
                          action(async () =>
                            persist({
                              ...latest.current!,
                              templates: latest.current!.templates.filter(
                                (x) => x.id !== v.id,
                              ),
                            }),
                          );
                      }}
                    >
                      <Trash2 size={15} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
              {!data.templates.length && (
                <Empty
                  title={t("A head start for your captions")}
                  description={t(
                    "Save reusable structures, hashtags and credits as templates.",
                  )}
                />
              )}
            </div>
          )}
          {section === "settings" && (
            <div className="stack" style={{ maxWidth: 760 }}>
              <section className="card stack">
                <h2>{t("Appearance & language")}</h2>
                <div className="formgrid">
                  <label>
                    {t("Theme")}
                    <select
                      value={theme}
                      onChange={(e) => setTheme(e.target.value)}
                      name="theme"
                    >
                      <option value="system">{t("System")}</option>
                      <option value="light">{t("Light")}</option>
                      <option value="dark">{t("Dark")}</option>
                    </select>
                  </label>
                  <label>
                    {t("Language")}
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      name="language"
                    >
                      <option value="en">{t("English")}</option>
                      <option value="vi">{t("Ti\u1EBFng Vi\u1EC7t")}</option>
                    </select>
                  </label>
                </div>
              </section>
              <section className="card stack">
                <h2>{t("Complete library backup")}</h2>
                <p className="muted">
                  {t(
                    "Save media, captions, channels and publishing history together. ZIP backups are not encrypted. Browser limit: 256 MB of media, 499 files including thumbnails.",
                  )}
                </p>
                <div className="row wrap">
                  <button
                    disabled={busy}
                    onClick={() =>
                      action(async () => {
                        setProgress(t("Preparing complete backup…"));
                        const archive = await exportFullBackup(latest.current!);
                        download(
                          `content-hub-${new Date().toISOString().slice(0, 10)}.zip`,
                          archive,
                        );
                        notify(t("Complete backup downloaded"));
                      })
                    }
                  >
                    <Download size={16} aria-hidden="true" />
                    {t("Download complete backup")}
                  </button>
                  <label>
                    {t("Restore complete backup")}
                    <input
                      type="file"
                      name="restore-complete"
                      accept=".zip,application/zip"
                      disabled={busy}
                      onChange={(e) => {
                        const file = e.currentTarget.files?.[0];
                        e.currentTarget.value = "";
                        if (!file) return;
                        action(async () => {
                          setProgress(t("Checking backup integrity…"));
                          const prepared = await inspectFullBackup(file);
                          const question =
                            language === "vi"
                              ? `Thay thư viện bằng ${prepared.library.contents.length} nội dung và ${prepared.mediaCount} tệp? Dữ liệu hiện tại sẽ được thay thế. Tệp cũ được giữ đến khi bạn dọn thủ công. Hãy sao lưu trước.`
                              : `Replace the library with ${prepared.library.contents.length} content items and ${prepared.mediaCount} media files? Current metadata will be replaced. Old files stay until you clean them manually. Make a backup first.`;
                          if (!confirm(question)) return;
                          const restored = await prepared.restore();
                          latest.current = restored;
                          setData(restored);
                          notify(t("Complete backup restored"));
                        });
                      }}
                    />
                  </label>
                </div>
                <p className="muted">
                  {t(
                    "Restores verify every media file before saving. Reconnect source folders on this device after restoring.",
                  )}
                </p>
              </section>
              <section className="card stack">
                <h2>{t("Your library, your data")}</h2>
                <StorageSummary t={t} />
                <p className="muted">
                  {t(
                    "JSON metadata exports exclude media. Choose the complete backup above to include media and thumbnails.",
                  )}
                </p>
                <div className="row wrap">
                  <button
                    onClick={() =>
                      download(
                        "content-hub-metadata.json",
                        JSON.stringify(data, null, 2),
                      )
                    }
                  >
                    <Download size={16} aria-hidden="true" />
                    {t("Export metadata")}
                  </button>
                  <label>
                    {t("Restore metadata")}
                    <input
                      type="file"
                      accept=".json"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (
                          f &&
                          confirm(
                            "Replace library metadata? Keep a backup first. Media assets are preserved.",
                          )
                        )
                          action(async () => {
                            if (f.size > 50000000)
                              throw Error("Backup exceeds 50 MB.");
                            await persist(
                              validateLibrary(JSON.parse(await f.text())),
                            );
                          });
                      }}
                      name="restore-metadata"
                    />
                  </label>
                  <button
                    onClick={() =>
                      action(async () => {
                        const referenced = new Set(
                          latest.current!.contents.flatMap((c) => [
                            ...contentAssets(c).map((a) => a.id),
                            c.thumbnailId,
                          ]),
                        );
                        const orphaned = (await db.assets.toArray()).filter(
                          (a) => !referenced.has(a.id),
                        );
                        if (
                          confirm(
                            `Remove ${orphaned.length} unused local files?`,
                          )
                        ) {
                          await commitLibrary(latest.current!, async () => {
                            await db.assets.bulkDelete(
                              orphaned.map((a) => a.id),
                            );
                          });
                          notify("Unused files removed");
                        }
                      })
                    }
                  >
                    {t("Clean unused files")}
                  </button>
                </div>
                <button
                  onClick={() =>
                    action(async () => {
                      const kept = await navigator.storage?.persist?.();
                      notify(
                        kept
                          ? "Persistent browser storage enabled"
                          : "Browser may clear files under storage pressure. Keep original media and metadata backups.",
                      );
                    })
                  }
                >
                  <HardDrive size={15} aria-hidden="true" />
                  {t("Request persistent storage")}
                </button>
              </section>
              <div className="notice">
                <ShieldCheck aria-hidden="true" />
                <p>
                  {t(
                    "Publishing is manual. Check your current social account, paste your caption and post in the target app before confirming here.",
                  )}
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
      {editor && (
        <Modal
          title={t(
            editor.kind === "content"
              ? "Content details"
              : editor.kind === "channel"
                ? "Channel details"
                : editor.kind === "publish"
                  ? "Confirm publication"
                  : "Caption template",
          )}
          description={t(
            editor.kind === "publish"
              ? "Only confirm after posting in the target app. This updates one channel’s history."
              : "Edits are saved on this device.",
          )}
          onClose={() => !busy && setEditor(null)}
          wide={editor.kind === "content"}
        >
          <form onSubmit={saveEditor}>
            {editor.kind === "content" && currentContent && (
              <div className="two-col">
                <div className="stack">
                  {currentContent.assets.length > 1 ? null : previewUrl ? (
                    currentContent.sourceFileName
                      .toLowerCase()
                      .endsWith(".mp4") ? (
                      <video
                        controls
                        playsInline
                        className="preview"
                        src={previewUrl}
                      />
                    ) : (
                      <img
                        src={previewUrl}
                        alt={currentContent.title}
                        className="preview"
                        width={360}
                        height={480}
                      />
                    )
                  ) : (
                    <div className="empty">
                      <Film size={32} aria-hidden="true" />
                      <p>
                        {t("Media is missing. Relink the source file below.")}
                      </p>
                    </div>
                  )}
                  <Carousel
                    content={currentContent}
                    change={(value) => setEditor({ kind: "content", value })}
                    replace={(assetId, file) =>
                      replacePhoto(currentContent.id, assetId, file)
                    }
                    stagedFiles={pendingPhotos}
                    busy={busy}
                    t={t}
                  />
                  {!!currentContent.originalCaptionText && (
                    <details>
                      <summary>{t("Original caption document")}</summary>
                      <pre
                        style={{
                          whiteSpace: "pre-wrap",
                          overflowWrap: "anywhere",
                        }}
                      >
                        {currentContent.originalCaptionText}
                      </pre>
                    </details>
                  )}
                  {currentContent.assets.length < 2 &&
                    !Object.keys(pendingPhotos).length && (
                      <label>
                        {t("Relink media")}
                        <input
                          type="file"
                          accept="video/mp4,video/quicktime,image/png,image/jpeg,image/webp"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) relink(currentContent, file);
                          }}
                          name="relink-media"
                        />
                      </label>
                    )}
                  <div className="row wrap">
                    <button type="button" onClick={() => copy(currentContent)}>
                      <Copy size={15} aria-hidden="true" />
                      {t("Copy caption")}
                    </button>
                    <button
                      type="button"
                      onClick={() => share(currentContent)}
                      disabled={busy}
                    >
                      {t("Copy & share")}
                    </button>
                    <button
                      type="button"
                      className="danger ghost"
                      onClick={() => removeContent(currentContent)}
                    >
                      <Trash2 size={15} aria-hidden="true" />
                      {t("Delete")}
                    </button>
                  </div>
                  <small>{currentContent.sourceFileName}</small>
                  {currentContent.sourceFileName
                    .toLowerCase()
                    .endsWith(".mp4") && (
                    <MediaInspector
                      key={currentContent.mediaAssetId}
                      assetId={currentContent.mediaAssetId}
                      t={t}
                    />
                  )}
                </div>
                <div className="stack">
                  <label>
                    {t("Title")}
                    <input
                      name="title"
                      defaultValue={currentContent.title}
                      required
                    />
                  </label>
                  <label>
                    {t("Caption")}
                    <textarea
                      name="caption"
                      defaultValue={currentContent.caption}
                      rows={8}
                    />
                  </label>
                  <label>
                    {t("Attribution")}
                    <input
                      name="attribution"
                      defaultValue={currentContent.attribution}
                    />
                  </label>
                  <div className="formgrid">
                    <label>
                      {t("Source URL")}
                      <input
                        name="sourceUrl"
                        type="url"
                        defaultValue={currentContent.sourceUrl}
                      />
                    </label>
                    <label>
                      {t("License")}
                      <input
                        name="license"
                        defaultValue={currentContent.license}
                      />
                    </label>
                  </div>
                  <div className="formgrid">
                    <label>
                      {t("Folder")}
                      <input
                        name="folder"
                        defaultValue={currentContent.folder}
                        list="folders"
                        maxLength={100}
                      />
                      <datalist id="folders">
                        {[
                          ...new Set(
                            data.contents.map((c) => c.folder).filter(Boolean),
                          ),
                        ].map((f) => (
                          <option key={f} value={f} />
                        ))}
                      </datalist>
                    </label>
                    <label>
                      {t("Language")}
                      <select
                        name="language"
                        defaultValue={currentContent.language}
                      >
                        <option value="en">English</option>
                        <option value="vi">Tiếng Việt</option>
                        <option value="other">{t("Other")}</option>
                      </select>
                    </label>
                  </div>
                  <label>
                    {t("Tags")}
                    <input
                      name="tags"
                      defaultValue={currentContent.tags.join(", ")}
                      maxLength={1000}
                    />
                  </label>
                  <div className="account-copy-actions">
                    {[
                      [
                        "Caption only",
                        parseCaption(currentContent.caption).caption,
                      ],
                      ["Hashtags", currentContent.hashtags.join(" ")],
                      ["Creator credit", currentContent.attribution],
                      ["Source URL", currentContent.sourceUrl],
                    ]
                      .filter(([, value]) => value)
                      .map(([label, value]) => (
                        <button
                          type="button"
                          key={label}
                          onClick={async () => {
                            try {
                              await navigator.clipboard.writeText(value!);
                              notify(t("Copied"));
                            } catch {
                              notify(t("Check clipboard permissions."));
                            }
                          }}
                        >
                          <Copy size={14} aria-hidden="true" />
                          {t("Copy")} {t(label!)}
                        </button>
                      ))}
                  </div>
                  <label>
                    {t("Status")}
                    <select name="status" defaultValue={currentContent.status}>
                      <option value="draft">{t("Draft")}</option>
                      <option value="ready">{t("Ready")}</option>
                      <option value="archived">{t("Archived")}</option>
                    </select>
                  </label>
                  <fieldset>
                    <legend>{t("Target channels")}</legend>
                    {data.channels.map((ch) => (
                      <label className="row" key={ch.id}>
                        <input
                          type="checkbox"
                          style={{ width: 18 }}
                          name="channels"
                          value={ch.id}
                          defaultChecked={data.tasks.some(
                            (task) =>
                              task.contentId === currentContent.id &&
                              task.channelId === ch.id &&
                              task.status !== "cancelled",
                          )}
                        />
                        {ch.name}
                      </label>
                    ))}
                    {!data.channels.length && (
                      <p className="muted">
                        {t("Add a channel from Channels first.")}
                      </p>
                    )}
                  </fieldset>
                  <label>
                    {t("Schedule for selected channels")}
                    <input
                      name="scheduledAt"
                      type="datetime-local"
                      defaultValue={localDateTime(
                        data.tasks.find(
                          (t) =>
                            t.contentId === currentContent.id &&
                            t.status === "scheduled",
                        )?.scheduledAt,
                      )}
                    />
                  </label>
                  <small>
                    {t(
                      "Scheduling organizes your queue. It does not automatically post.",
                    )}
                  </small>
                </div>
              </div>
            )}
            {editor.kind === "channel" && (
              <div className="formgrid">
                <label className="full">
                  {t("Folder mappings (one path per line)")}
                  <textarea
                    name="folderMappings"
                    defaultValue={editor.value?.folderMappings.join("\n")}
                    rows={3}
                  />
                </label>
                <label className="full">
                  {t("Classification keywords (comma separated)")}
                  <input
                    name="keywords"
                    defaultValue={editor.value?.keywords.join(", ")}
                  />
                </label>
                <label>
                  {t("Category")}
                  <input
                    name="category"
                    defaultValue={editor.value?.category}
                    maxLength={120}
                  />
                </label>
                <label>
                  {t("Content language")}
                  <select
                    name="language"
                    defaultValue={editor.value?.language ?? "en"}
                  >
                    <option value="en">English</option>
                    <option value="vi">Tiếng Việt</option>
                    <option value="other">{t("Other")}</option>
                  </select>
                </label>
                <label className="full">
                  {t("Publishing notes")}
                  <textarea
                    name="notes"
                    defaultValue={editor.value?.notes}
                    maxLength={4000}
                  />
                </label>
                <label className="full">
                  {t("Channel name")}
                  <input
                    name="name"
                    defaultValue={editor.value?.name}
                    required
                  />
                </label>
                <label>
                  {t("Username")}
                  <input
                    name="username"
                    defaultValue={editor.value?.username}
                    required
                  />
                </label>
                <label>
                  {t("Platform")}
                  <select
                    name="platform"
                    defaultValue={editor.value?.platform ?? "TikTok"}
                  >
                    {["TikTok", "YouTube", "Instagram", "Other"].map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="full">
                  {t("Profile URL")}
                  <input
                    name="profileUrl"
                    type="url"
                    defaultValue={editor.value?.profileUrl}
                  />
                </label>
                <label>
                  {t("Channel color")}
                  <input
                    name="color"
                    type="color"
                    defaultValue={editor.value?.color ?? "#0f766e"}
                  />
                </label>
              </div>
            )}
            {editor.kind === "publish" && (
              <div className="stack">
                <div className="notice">
                  <CheckCircle2 aria-hidden="true" />
                  <div>
                    <h3>
                      {
                        data.contents.find(
                          (c) => c.id === editor.task.contentId,
                        )?.title
                      }
                    </h3>
                    <p>
                      {
                        data.channels.find(
                          (c) => c.id === editor.task.channelId,
                        )?.name
                      }
                    </p>
                  </div>
                </div>
                <label>
                  {t("Published post URL (optional)")}
                  <input type="url" name="url" />
                </label>
                <label className="row">
                  <input
                    type="checkbox"
                    style={{ width: 18 }}
                    name="confirm"
                    required
                  />
                  {t("I posted this content to the channel shown above.")}
                </label>
              </div>
            )}
            {editor.kind === "template" && (
              <div className="stack">
                <label>
                  {t("Template name")}
                  <input
                    name="name"
                    required
                    defaultValue={
                      data.templates.find((x) => x.id === editor.id)?.name
                    }
                  />
                </label>
                <label>
                  {t("Template text")}
                  <textarea
                    name="text"
                    required
                    rows={8}
                    defaultValue={
                      data.templates.find((x) => x.id === editor.id)?.text
                    }
                  />
                </label>
              </div>
            )}
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
            <div className="form-actions">
              <button
                type="button"
                disabled={busy}
                onClick={(e) =>
                  e.currentTarget
                    .closest("[role=dialog]")
                    ?.querySelector<HTMLButtonElement>(".close")
                    ?.click()
                }
              >
                {t("Cancel")}
              </button>
              <button className="primary" disabled={busy}>
                {busy
                  ? "Saving…"
                  : editor.kind === "publish"
                    ? "Confirm published"
                    : t("Save changes")}
              </button>
            </div>
          </form>
        </Modal>
      )}
      {toastView}
    </div>
  );
}
function localDateTime(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 16);
}
