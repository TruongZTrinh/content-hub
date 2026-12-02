import { reviewStagedBackup } from "./backup-transaction";
import { NativeModules, Platform } from "react-native";
import { contentAssets, mimeFor, validateLibrary, type Library } from "@content/core";
import {
  referencedAssetIds,
  validateBackupManifest,
} from "@content/core/backup";
import { isManagedMedia } from "./managed-media";
interface BackupBridge {
  create(library: string, descriptors: string): Promise<{ uri: string }>;
  inspect(uri: string): Promise<{ token: string; manifest: string }>;
  copyForRestore(token: string): Promise<Record<string, string>>;
  finishRestore(token: string, committed: boolean): Promise<void>;
}
function bridge(): BackupBridge {
  const value =
    Platform.OS === "android" ? NativeModules.ContentBackup : undefined;
  if (!value)
    throw Error("Rebuild the Android app to enable complete backups.");
  return value as BackupBridge;
}
export async function createNativeBackup(library: Library) {
  const valid = validateLibrary(library),
    ids = referencedAssetIds(valid);
  const described = new Map(
    valid.contents
      .flatMap((c) => contentAssets(c))
      .map((a) => [a.id, { name: a.filename, mime: a.mimeType }]),
  );
  const descriptors = ids.map((id) => ({
    id,
    ...(described.get(id) ?? {
      name: id.split("/").pop() ?? "thumbnail.jpg",
      mime: mimeFor(id.split("/").pop() ?? ""),
    }),
  }));
  if (ids.some((id) => !isManagedMedia(id)))
    throw Error(
      "Some media needs relinking before a complete backup can be created.",
    );
  // Validate the portable contract before native IO; native supplies actual sizes/hashes.
  validateBackupManifest({
    format: "content-hub-backup",
    version: 1,
    createdAt: new Date().toISOString(),
    library: valid,
    assets: descriptors.map((a, i) => ({
      ...a,
      entry: `media/${String(i).padStart(6, "0")}.bin`,
      size: 0,
      sha256: "0".repeat(64),
    })),
  });
  return (
    await bridge().create(JSON.stringify(valid), JSON.stringify(descriptors))
  ).uri;
}
export async function prepareNativeBackup(uri: string) {
  const native = bridge(),
    staged = await native.inspect(uri);
  return reviewStagedBackup(staged, native, isManagedMedia);
}
