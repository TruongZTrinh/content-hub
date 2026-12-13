import * as Sharing from "expo-sharing";
import { inboxBridge } from "./inbox";
import { managedMediaUri } from "./managed-media";

export const canOpenVideo = () => typeof inboxBridge?.openVideo === "function";
export const canSaveVideo = () => typeof inboxBridge?.saveVideo === "function";

export function exportedVideoName(title: string): string {
  const name = title
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, "-")
    .replace(/\.mp4$/i, "")
    .trim()
    .replace(/^(?:ContentHub_)+/i, "")
    .slice(0, 100);
  return `ContentHub_${name || "video"}.mp4`;
}

export async function openVideoFile(uri: string) {
  const file = managedMediaUri(uri);
  if (!file) throw Error("Select an available video from the library.");
  if (inboxBridge?.openVideo) return inboxBridge.openVideo(file);
  // Installed clients predating the native Open action can still use the system share sheet.
  if (!(await Sharing.isAvailableAsync()))
    throw Error("File sharing is unavailable.");
  await Sharing.shareAsync(file, {
    mimeType: "video/mp4",
    dialogTitle: "Share video",
  });
}

export async function saveVideoFile(
  uri: string,
  title: string,
): Promise<string | null> {
  const file = managedMediaUri(uri);
  if (!file) throw Error("Select an available video from the library.");
  if (!inboxBridge?.saveVideo)
    throw Error("Update the Android app to save videos to a device folder.");
  return inboxBridge.saveVideo(file, exportedVideoName(title));
}
