import { z } from "zod";
import { contentAssets, validateLibrary, type Library } from "./index";
export const backupLimits = {
  assets: 499,
  asset: 250 * 1024 * 1024,
  total: 1024 * 1024 * 1024,
  metadata: 50 * 1024 * 1024,
};
const assetSchema = z
  .object({
    id: z.string().min(1).max(4096),
    entry: z.string().regex(/^media\/\d{6}\.bin$/),
    name: z.string().max(1000),
    mime: z.string().max(200),
    size: z.number().int().nonnegative().max(backupLimits.asset),
    sha256: z.string().regex(/^[a-f0-9]{64}$/),
  })
  .strict();
const manifestSchema = z
  .object({
    format: z.literal("content-hub-backup"),
    version: z.literal(1),
    createdAt: z.iso.datetime(),
    library: z.unknown(),
    assets: z.array(assetSchema).max(backupLimits.assets),
  })
  .strict();
export type BackupAsset = z.infer<typeof assetSchema>;
export type BackupManifest = Omit<z.infer<typeof manifestSchema>, "library"> & {
  library: Library;
};
export function referencedAssetIds(library: Library): string[] {
  return [
    ...new Set(
      library.contents
        .flatMap((c) => [
          c.mediaAssetId,
          ...contentAssets(c).map((a) => a.id),
          c.thumbnailId,
        ])
        .filter(Boolean),
    ),
  ];
}
export function validateBackupManifest(value: unknown): BackupManifest {
  const parsed = manifestSchema.parse(value),
    library = validateLibrary(parsed.library);
  const ids = new Set(parsed.assets.map((a) => a.id)),
    entries = new Set(parsed.assets.map((a) => a.entry));
  if (
    ids.size !== parsed.assets.length ||
    entries.size !== parsed.assets.length
  )
    throw Error("Backup contains duplicate media identifiers or paths.");
  const required = referencedAssetIds(library);
  if (required.length !== ids.size || required.some((id) => !ids.has(id)))
    throw Error(
      "Backup must contain every referenced media file and thumbnail, and no unused files.",
    );
  if (parsed.assets.reduce((n, a) => n + a.size, 0) > backupLimits.total)
    throw Error("Backup media exceeds 1 GB.");
  return { ...parsed, library };
}
/** Restored files get fresh platform-owned IDs; folder grants never transfer. */
export function remapBackupLibrary(
  manifest: BackupManifest,
  ids: ReadonlyMap<string, string>,
): Library {
  const valid = validateBackupManifest(manifest);
  const mapped = [...ids.values()];
  if (
    ids.size !== valid.assets.length ||
    new Set(mapped).size !== mapped.length ||
    mapped.some((id) => !id)
  )
    throw Error("Invalid restored media mapping.");
  const map = (id: string) => {
    if (!id) return "";
    const next = ids.get(id);
    if (!next) throw Error("Missing restored media.");
    return next;
  };
  return validateLibrary({
    ...valid.library,
    sources: valid.library.sources.map((s) => ({
      ...s,
      uri: "",
      lastScan: "",
      files: [],
      error: "Choose this folder again on this device.",
    })),
    contents: valid.library.contents.map((c) => ({
      ...c,
      mediaAssetId: map(c.mediaAssetId),
      thumbnailId: map(c.thumbnailId),
      assets: c.assets.map((a) => ({ ...a, id: map(a.id) })),
      discoveryKey: "",
    })),
  });
}
