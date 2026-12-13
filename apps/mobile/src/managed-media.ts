import { Directory, Paths } from "expo-file-system";

function comparableUri(uri: string) {
  // Android's native canonical filesDir and Expo may use these equivalent user-0 roots.
  return uri.replace(
    /^file:\/+(?:data\/data|data\/user\/0)\//,
    "file:///data/user/0/",
  );
}

export function isManagedMedia(uri: string) {
  return managedMediaUri(uri) !== undefined;
}

export function managedMediaUri(uri: string): string | undefined {
  const directory =
    new Directory(Paths.document, "media").uri.replace(/\/$/, "") + "/";
  const prefix = comparableUri(directory);
  const candidate = comparableUri(uri.startsWith("/") ? "file://" + uri : uri);
  if (!candidate.startsWith(prefix)) return undefined;
  const filename = candidate.slice(prefix.length);
  return /^[a-zA-Z0-9_-]+\.(mp4|mov|webp|png|jpe?g)$/i.test(filename)
    ? directory + filename
    : undefined;
}
