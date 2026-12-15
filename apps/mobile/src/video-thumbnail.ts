import * as VideoThumbnails from "expo-video-thumbnails";
import { File, Directory, Paths } from "expo-file-system";
import * as Crypto from "expo-crypto";
import { managedMediaUri } from "./managed-media";

const previews = new Map<string, Promise<string>>();
export function videoThumbnail(uri: string): Promise<string> {
  const managed = managedMediaUri(uri);
  if (!managed) return Promise.reject(Error("Video is unavailable."));
  const cached = previews.get(managed);
  if (cached) return cached;
  const preview = VideoThumbnails.getThumbnailAsync(managed, {
    time: 0,
    quality: 0.6,
  })
    .then((result) => result.uri)
    .catch((error) => {
      previews.delete(managed);
      throw error;
    });
  previews.set(managed, preview);
  if (previews.size > 60) previews.delete(previews.keys().next().value!);
  return preview;
}

export async function saveVideoThumbnail(uri: string): Promise<string> {
  const temporary = await videoThumbnail(uri);
  const directory = new Directory(Paths.document, "media");
  directory.create({ intermediates: true, idempotent: true });
  const image = new File(directory, `${Crypto.randomUUID()}.jpg`);
  try {
    new File(temporary).copy(image);
    return image.uri;
  } catch (error) {
    if (image.exists) image.delete();
    throw error;
  }
}
