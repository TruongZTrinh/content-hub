import JSZip from "jszip";
import { validateLibrary, type Library } from "@content/core";
import {
  backupLimits,
  referencedAssetIds,
  validateBackupManifest,
  remapBackupLibrary,
  type BackupManifest,
} from "@content/core/backup";
import { unpack } from "@content/core/import-engine";
import { db, commitLibrary, hashFile } from "./storage";
// Browser archives are assembled in memory; native streaming can use larger limits.
export const browserBackupLimit = 256 * 1024 * 1024;
export async function exportFullBackup(library: Library): Promise<Blob> {
  const snapshot = validateLibrary(library),
    ids = referencedAssetIds(snapshot);
  if (ids.length > backupLimits.assets)
    throw Error(
      "A backup supports up to 499 media files including thumbnails.",
    );
  // Read all references in one transaction. Keep Blob handles after it closes;
  // hashing and ZIP encoding cannot run inside an IndexedDB transaction.
  const stored = await db.transaction("r", db.assets, () =>
    db.assets.bulkGet(ids),
  );
  if (stored.some((a) => !a))
    throw Error(
      "Some media is missing. Relink it before making a complete backup.",
    );
  if (stored.reduce((n, a) => n + a!.blob.size, 0) > browserBackupLimit)
    throw Error(
      "Browser full backups support up to 256 MB of media. Keep larger originals separately until native streaming backup is available.",
    );
  const zip = new JSZip(),
    assets: BackupManifest["assets"] = [];
  for (let i = 0; i < ids.length; i++) {
    const item = stored[i]!;
    if (item.blob.size > backupLimits.asset)
      throw Error("A media file exceeds the 250 MB backup limit.");
    const bytes = new Uint8Array(await item.blob.arrayBuffer()),
      entry = `media/${String(i).padStart(6, "0")}.bin`;
    assets.push({
      id: ids[i],
      entry,
      name: item.name,
      mime: item.blob.type,
      size: bytes.length,
      sha256: await hashFile(bytes),
    });
    zip.file(entry, bytes, { compression: "STORE" });
  }
  const manifest = validateBackupManifest({
    format: "content-hub-backup",
    version: 1,
    createdAt: new Date().toISOString(),
    library: snapshot,
    assets,
  });
  const json = JSON.stringify(manifest);
  if (new TextEncoder().encode(json).length > backupLimits.metadata)
    throw Error("Backup metadata exceeds 50 MB.");
  zip.file("manifest.json", json, { compression: "STORE" });
  return zip.generateAsync({
    type: "blob",
    compression: "STORE",
    mimeType: "application/zip",
  });
}
export async function inspectFullBackup(file: File) {
  if (file.size > browserBackupLimit + backupLimits.metadata + 1024 * 1024)
    throw Error("Backup exceeds the browser restore limit.");
  const entries = await unpack(new Uint8Array(await file.arrayBuffer()));
  const manifestEntry = entries.find((e) => e.name === "manifest.json");
  if (!manifestEntry || manifestEntry.size > backupLimits.metadata)
    throw Error("Missing or oversized backup manifest.");
  const manifest = validateBackupManifest(
    JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(
        await manifestEntry.bytes(),
      ),
    ),
  );
  if (manifest.assets.reduce((n, a) => n + a.size, 0) > browserBackupLimit)
    throw Error("Browser restore supports up to 256 MB of media.");
  if (entries.length !== manifest.assets.length + 1)
    throw Error("Backup contains unexpected files.");
  const files = new Map(entries.map((e) => [e.name, e]));
  const staged: { id: string; name: string; blob: Blob }[] = [],
    ids = new Map<string, string>();
  for (const asset of manifest.assets) {
    const entry = files.get(asset.entry);
    if (!entry || entry.size !== asset.size)
      throw Error("A backup media file is missing or has the wrong size.");
    const bytes = await entry.bytes();
    if ((await hashFile(bytes)) !== asset.sha256)
      throw Error("Backup media failed its SHA-256 integrity check.");
    const id = crypto.randomUUID();
    ids.set(asset.id, id);
    staged.push({
      id,
      name: asset.name,
      blob: new Blob([bytes as BlobPart], { type: asset.mime }),
    });
  }
  const library = remapBackupLibrary(manifest, ids);
  return {
    library,
    mediaCount: staged.length,
    restore: async () => {
      // Old files remain until a separate explicit cleanup; failed commits retain everything.
      await commitLibrary(library, async () => {
        await db.assets.bulkPut(staged);
      });
      return library;
    },
  };
}
