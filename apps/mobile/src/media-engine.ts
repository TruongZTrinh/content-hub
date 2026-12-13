import { NativeModules, Platform } from "react-native";
import { isManagedMedia, managedMediaUri } from "./managed-media";
import {
  processingSchema,
  type MediaInspection,
  type ProcessingOptions,
} from "@content/core/media-engine";
type NativeEngine = {
  inspect(uri: string): Promise<MediaInspection>;
  process(
    uri: string,
    preset: string,
    height: number,
    start: number,
    end: number,
    mute: boolean,
  ): Promise<string>;
  progress(): Promise<number>;
  cancel(): void;
};
const engine = NativeModules.ContentMedia as NativeEngine | undefined;
export const nativeMediaAvailable =
  Platform.OS === "android" && Boolean(engine);
export async function inspectNative(uri: string) {
  if (!engine || !isManagedMedia(uri))
    throw Error(
      "Import this video before inspecting it. Android development build required.",
    );
  return engine.inspect(uri);
}
export async function processNative(
  uri: string,
  input: ProcessingOptions,
  signal: AbortSignal,
  onProgress: (n: number) => void,
) {
  if (!engine || !isManagedMedia(uri))
    throw Error(
      "Import this video before processing it. Android development build required.",
    );
  const options = processingSchema.parse(input);
  if (
    options.aspect !== "original" ||
    options.volume !== 1 ||
    options.cleanTechnicalMetadata ||
    options.replaceAudio ||
    options.sharpen ||
    options.brightness !== 0 ||
    options.contrast !== 1
  )
    throw Error(
      "Use the web media studio for aspect-ratio, volume and software-tag adjustments.",
    );
  if (signal.aborted) throw Error("Processing cancelled.");
  const cancel = () => engine.cancel();
  signal.addEventListener("abort", cancel, { once: true });
  const timer = setInterval(
    () =>
      void engine
        .progress()
        .then((n) => {
          if (n >= 0) onProgress(n);
        })
        .catch(() => {}),
    500,
  );
  try {
    const result = await engine.process(
      uri,
      options.preset,
      options.height === "original" ? 0 : Number(options.height),
      options.start,
      options.end,
      options.mute,
    );
    if (signal.aborted) throw Error("Processing cancelled.");
    const output = managedMediaUri(result);
    if (!output) throw Error("Processing returned an invalid file path.");
    return output;
  } finally {
    clearInterval(timer);
    signal.removeEventListener("abort", cancel);
  }
}
