import {
  captionParts,
  classifyChannel,
  contentSchema,
  fileFingerprint,
  isCompleteFile,
  matchFiles,
  imagePattern,
  documentPattern,
  mediaPattern,
  validateMedia,
  mimeFor,
  type Library,
  type FileEntry,
  type IndexedFile,
} from "./index";
import { readDocument, limits } from "./import-engine";
export type DiscoveredFile = Omit<IndexedFile, "fingerprint">;
export type InboxSource = Library["sources"][number];
export interface InboxFile {
  uri: string;
  exists: boolean;
  bytes: () => Promise<Uint8Array>;
  copy: (uri: string) => void;
  delete: () => void;
}
export interface InboxRuntime {
  file: (...parts: string[]) => InboxFile;
  mediaDirectory: () => string;
  uuid: () => string;
  hash: (bytes: Uint8Array) => Promise<string>;
  stage: (uri: string, name: string) => Promise<string>;
}
/** Copy originals only at commit; metadata fingerprints avoid re-reading unchanged videos. */
export async function scanInbox(
  library: Library,
  source: InboxSource,
  files: DiscoveredFile[],
  save: (value: Library) => Promise<void>,
  runtime: InboxRuntime,
) {
  if (
    files.length > limits.files ||
    files.reduce((n, f) => n + f.size, 0) > limits.total
  )
    throw Error("Source exceeds 500 files or 1 GB.");
  const next = structuredClone(library),
    staged = new Map<string, InboxFile>(),
    created: InboxFile[] = [];
  const index: IndexedFile[] = files
    .filter((f) => isCompleteFile(f))
    .map((f) => {
      const fingerprint = fileFingerprint(f),
        previous = source.files.find(
          (v) => v.uri === f.uri && v.fingerprint === fingerprint,
        );
      return {
        ...f,
        fingerprint,
        ...(previous
          ? {
              contentId: previous.contentId,
              text: previous.text,
              error: previous.error,
            }
          : {}),
      };
    });
  async function local(f: IndexedFile) {
    let file = staged.get(f.uri);
    if (!file) {
      file = runtime.file(await runtime.stage(f.uri, f.name));
      staged.set(f.uri, file);
    }
    return file;
  }
  const entries: FileEntry[] = index.map((f) => ({
    name: f.name,
    size: f.size,
    bytes: async () => (await local(f)).bytes(),
  }));
  const directory = runtime.mediaDirectory();
  let added = 0,
    updated = 0,
    duplicates = 0;
  try {
    const media = entries.filter((f) => mediaPattern.test(f.name));
    const documents = entries.filter((f) => documentPattern.test(f.name));
    const groups =
      source.uri === "incoming:" &&
      media.length > 1 &&
      media.every((f) => imagePattern.test(f.name)) &&
      documents.length <= 1
        ? [
            {
              key: `Shared photos ${runtime.uuid().slice(0, 8)}`,
              media,
              documents,
              carousel: true,
              state: documents.length
                ? ("matched" as const)
                : ("missing-caption" as const),
            },
          ]
        : matchFiles(entries);
    for (const group of groups) {
      const members = index.filter((f) =>
        [...group.media, ...group.documents].some((e) => e.name === f.name),
      );
      const key = source.id + ":" + group.key;
      const existing =
        next.contents.find((c) => c.discoveryKey === key) ??
        next.contents.find((c) => members.some((f) => f.contentId === c.id));
      const changed = members.some(
        (f) =>
          !source.files.some(
            (p) =>
              p.uri === f.uri && p.fingerprint === f.fingerprint && p.contentId,
          ),
      );
      if (!changed) continue;
      if (existing && existing.assets.length > group.media.length) {
        members.forEach((f) => {
          f.contentId = existing.id;
          f.error =
            "Some source photos moved or grouping changed. The existing package was preserved; review files before replacing it.";
        });
        continue;
      }
      if (group.state === "ambiguous" || !group.media.length) {
        members.forEach((f) => {
          f.error =
            group.state === "ambiguous"
              ? "Ambiguous files: use file import to choose the correct pair."
              : "Waiting for media";
        });
        continue;
      }
      let text = "";
      try {
        if (group.documents.length === 1) {
          const document = members.find(
            (f) => f.name === group.documents[0].name,
          )!;
          text = document.text ?? (await readDocument(group.documents[0]));
          document.text = text;
        }
        if (
          existing &&
          (existing.version > 1 ||
            next.tasks.some(
              (t) => t.contentId === existing.id && t.status === "published",
            ))
        ) {
          members.forEach((f) => {
            f.contentId = existing.id;
            f.error =
              "Source changed; your edits and publishing history were preserved. Review original files before replacing content.";
          });
          continue;
        }
        const assets = [];
        for (const entry of group.media) {
          const f = members.find((f) => f.name === entry.name)!;
          const old = source.files.find(
            (p) => p.uri === f.uri && p.fingerprint === f.fingerprint,
          );
          const retained =
            old?.contentId === existing?.id
              ? existing?.assets.find((a) => a.filename === f.name)
              : undefined;
          if (retained) {
            assets.push(retained);
            continue;
          }
          const original = await local(f),
            bytes = await original.bytes();
          validateMedia(bytes, f.name);
          const hash = await runtime.hash(bytes);
          const dest = runtime.file(
            directory,
            `${runtime.uuid()}.${f.name.split(".").pop()!.toLowerCase()}`,
          );
          original.copy(dest.uri);
          created.push(dest);
          assets.push({
            id: dest.uri,
            filename: f.name,
            mimeType: mimeFor(f.name),
            hash,
          });
        }
        const hash = assets
          .map((a) => a.hash)
          .sort()
          .join(":");
        const duplicate = next.contents.find(
          (c) => c.id !== existing?.id && c.hash === hash,
        );
        if (duplicate) {
          members.forEach((f) => {
            f.contentId = duplicate.id;
            f.error = "Duplicate media already exists in the library";
          });
          duplicates++;
          continue;
        }
        const suggestion = classifyChannel(next.channels, {
          path: group.media[0].name,
          text,
          mappedChannelId: source.channelId,
        });
        const at = new Date().toISOString();
        const content = contentSchema.parse({
          ...existing,
          id: existing?.id ?? runtime.uuid(),
          title: group.key,
          mediaAssetId: assets[0].id,
          sourceFileName: assets[0].filename,
          thumbnailId: assets[0].mimeType.startsWith("image/")
            ? assets[0].id
            : "",
          assets,
          ...captionParts(text),
          classificationReason: suggestion.reason,
          discoveryKey: key,
          status: text.trim() ? "ready" : "draft",
          hash,
          fileSize: members
            .filter((f) => mediaPattern.test(f.name))
            .reduce((n, f) => n + f.size, 0),
          createdAt: existing?.createdAt ?? at,
          updatedAt: at,
          version: 1,
        });
        if (existing) {
          next.contents = next.contents.map((c) =>
            c.id === existing.id ? content : c,
          );
          updated++;
        } else {
          next.contents.push(content);
          added++;
        }
        if (
          suggestion.channelId &&
          !next.tasks.some(
            (t) => t.contentId === content.id && t.status !== "cancelled",
          )
        )
          next.tasks.push({
            id: runtime.uuid(),
            contentId: content.id,
            channelId: suggestion.channelId,
            status: "pending",
          });
        members.forEach((f) => {
          f.contentId = content.id;
          f.error = undefined;
        });
      } catch (e) {
        members.forEach((f) => {
          f.error =
            e instanceof Error
              ? e.message
              : "Could not prepare file. Try scanning again.";
        });
      }
    }
    const result = {
      ...source,
      files: index,
      lastScan: new Date().toISOString(),
      error: "",
    };
    next.sources = [...next.sources.filter((s) => s.id !== source.id), result];
    // Keep incomplete source entries for the next pass, without touching originals.
    const refs = new Set(
      next.contents.flatMap((c) => c.assets.map((a) => a.id)),
    );
    for (const file of created)
      if (!refs.has(file.uri) && file.exists) file.delete();
    await save(next);
    return {
      added,
      updated,
      duplicates,
      issues: index.filter((f) => f.error).length,
      waiting: files.length - index.length,
    };
  } catch (e) {
    for (const f of created) if (f.exists) f.delete();
    throw e;
  } finally {
    for (const f of staged.values()) if (f.exists) f.delete();
  }
}
