import Dexie, { type Table } from "dexie";
import {
  validateLibrary,
  type ContentItem,
  type PublishingTask,
  type Channel,
  type FileEntry,
} from "@content/core";
import type { ReturnTypeOfLibrary } from "./types";
class LibraryDatabase extends Dexie {
  state!: Table<
    { id: string; value: ReturnTypeOfLibrary; revision?: number },
    string
  >;
  assets!: Table<{ id: string; blob: Blob; name: string }, string>;
  constructor() {
    super("content-hub");
    this.version(1).stores({ state: "id", assets: "id" });
  }
}
export const db = new LibraryDatabase();
let expectedRevision: number | null = null;
let writes: Promise<void> = Promise.resolve();
function revision(record: { revision?: number } | undefined) {
  const value = record?.revision ?? 0;
  if (!Number.isSafeInteger(value) || value < 0)
    throw Error("The library revision is invalid. Restore a valid backup.");
  return value;
}
export async function loadLibrary() {
  const record = await db.state.get("library");
  const value = record ? validateLibrary(record.value) : null;
  expectedRevision = revision(record);
  return value;
}
/** One authoritative transaction for metadata and all associated asset changes.
 * A stale tab must never overwrite a newer snapshot or delete its media.
 * Legacy records have revision zero; the library payload/schema stays unchanged.
 */
export function commitLibrary(
  value: ReturnTypeOfLibrary,
  changeAssets: () => Promise<unknown> = async () => {},
) {
  if (Dexie.currentTransaction)
    throw Error("Library commits must own their transaction.");
  const valid = validateLibrary(value);
  const expected = expectedRevision;
  const task = writes
    .catch(() => {})
    .then(async () => {
      if (expected === null)
        throw Error("Wait for the library to finish opening.");
      await db.transaction("rw", db.state, db.assets, async () => {
        const stored = await db.state.get("library");
        if (revision(stored) !== expected)
          throw Error(
            "Your library changed in another tab. Keep a copy of your edits, then reload this page before saving.",
          );
        if (!Number.isSafeInteger(expected + 1))
          throw Error(
            "The library revision limit was reached. Export a backup.",
          );
        await changeAssets();
        await db.state.put({
          id: "library",
          value: valid,
          revision: expected + 1,
        });
      });
      // Advance only after the entire transaction commits; failed writes can retry.
      expectedRevision = expected + 1;
    });
  writes = task;
  return task;
}
export function saveLibrary(value: ReturnTypeOfLibrary) {
  return commitLibrary(value);
}
export async function assetUrl(id: string) {
  const a = await db.assets.get(id);
  return a ? URL.createObjectURL(a.blob) : "";
}
export async function hashFile(bytes: Uint8Array) {
  return Array.from(
    new Uint8Array(
      await crypto.subtle.digest("SHA-256", bytes as BufferSource),
    ),
    (x) => x.toString(16).padStart(2, "0"),
  ).join("");
}
export async function storeImport(
  items: {
    content: ContentItem;
    task?: PublishingTask;
    assets: { id: string; blob: Blob; name: string }[];
  }[],
  library: ReturnTypeOfLibrary,
) {
  await commitLibrary(
    {
      ...library,
      contents: [...library.contents, ...items.map((x) => x.content)],
      tasks: [
        ...library.tasks,
        ...items.flatMap((x) => (x.task ? [x.task] : [])),
      ],
    },
    async () => {
      for (const item of items) await db.assets.bulkPut(item.assets);
    },
  );
}
export async function thumbnail(blob: Blob): Promise<{
  blob: Blob;
  duration: number;
  width?: number;
  height?: number;
} | null> {
  if (!blob.type.startsWith("video/")) return { blob, duration: 0 };
  return new Promise((resolve) => {
    const v = document.createElement("video");
    const url = URL.createObjectURL(blob);
    const cleanup = () => {
      clearTimeout(timeout);
      URL.revokeObjectURL(url);
      v.removeAttribute("src");
      v.load();
    };
    const timeout = setTimeout(() => {
      cleanup();
      resolve(null);
    }, 12000);
    v.muted = true;
    v.preload = "metadata";
    v.onloadedmetadata = () => {
      v.currentTime = Math.min(0.2, v.duration / 2);
    };
    v.onerror = () => {
      cleanup();
      resolve(null);
    };
    v.onseeked = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 360;
      canvas.height = Math.max(
        1,
        Math.round((v.videoHeight * 360) / Math.max(1, v.videoWidth)),
      );
      canvas.getContext("2d")?.drawImage(v, 0, 0, canvas.width, canvas.height);
      const duration = v.duration;
      canvas.toBlob(
        (b) => {
          cleanup();
          resolve(
            b
              ? {
                  blob: b,
                  duration,
                  width: v.videoWidth,
                  height: v.videoHeight,
                }
              : null,
          );
        },
        "image/jpeg",
        0.8,
      );
    };
    v.src = url;
  });
}
