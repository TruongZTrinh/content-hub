import type { Library } from "@content/core";
import {
  validateBackupManifest,
  remapBackupLibrary,
} from "@content/core/backup";
export interface StagedRestoreBridge {
  copyForRestore(token: string): Promise<Record<string, string>>;
  finishRestore(token: string, committed: boolean): Promise<void>;
}
/** Review performs no activation. Only an explicit restore invokes the save callback. */
export async function reviewStagedBackup(
  staged: { token: string; manifest: string },
  native: StagedRestoreBridge,
  isSafeMedia: (id: string) => boolean,
) {
  try {
    const manifest = validateBackupManifest(JSON.parse(staged.manifest));
    let closed = false;
    return {
      manifest,
      cancel: async () => {
        if (closed) return;
        closed = true;
        await native.finishRestore(staged.token, false);
      },
      restore: async (save: (library: Library) => Promise<void>) => {
        if (closed)
          throw Error("This backup review is closed. Choose the file again.");
        closed = true;
        let committed = false;
        try {
          const mapping = await native.copyForRestore(staged.token);
          if (Object.values(mapping).some((id) => !isSafeMedia(id)))
            throw Error("Native restore returned an unsafe media location.");
          const library = remapBackupLibrary(
            manifest,
            new Map(Object.entries(mapping)),
          );
          await save(library);
          committed = true;
          return library;
        } finally {
          await native.finishRestore(staged.token, committed);
        }
      },
    };
  } catch (error) {
    await native.finishRestore(staged.token, false);
    throw error;
  }
}
