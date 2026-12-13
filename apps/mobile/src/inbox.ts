import { NativeModules, Platform } from "react-native";
import { Directory, File, Paths } from "expo-file-system";
import * as Crypto from "expo-crypto";
import type { Library } from "@content/core";
import {
  scanInbox as prepare,
  type DiscoveredFile,
  type InboxSource,
  type InboxRuntime,
} from "@content/core/discovery-engine";
export type { InboxSource } from "@content/core/discovery-engine";
interface InboxBridge {
  pickFolder(): Promise<{ uri: string; name: string } | null>;
  releaseFolder(uri: string): Promise<void>;
  scan(uri: string): Promise<DiscoveredFile[]>;
  stage(uri: string, name: string): Promise<string>;
  pickMedia(): Promise<DiscoveredFile[]>;
  takeIncoming(): Promise<DiscoveredFile[]>;
  share(uris: string[]): Promise<void>;
  openVideo?(uri: string): Promise<void>;
  saveVideo?(uri: string, name: string): Promise<string | null>;
}
export const inboxBridge: InboxBridge | undefined =
  Platform.OS === "android" ? NativeModules.ContentInbox : undefined;
export async function scanInbox(
  library: Library,
  source: InboxSource,
  files: DiscoveredFile[],
  save: (value: Library) => Promise<void>,
) {
  if (!inboxBridge)
    throw Error("Rebuild the Android app to enable Smart Inbox.");
  const runtime: InboxRuntime = {
    file: (...parts) => {
      const file = new File(...parts);
      return {
        uri: file.uri,
        get exists() {
          return file.exists;
        },
        bytes: () => file.bytes(),
        copy: (uri) => file.copy(new File(uri)),
        delete: () => file.delete(),
      };
    },
    mediaDirectory: () => {
      const directory = new Directory(Paths.document, "media");
      directory.create({ idempotent: true, intermediates: true });
      return directory.uri;
    },
    uuid: () => Crypto.randomUUID(),
    hash: async (bytes) =>
      Array.from(
        new Uint8Array(
          await Crypto.digest(
            Crypto.CryptoDigestAlgorithm.SHA256,
            new Uint8Array(bytes),
          ),
        ),
        (v) => v.toString(16).padStart(2, "0"),
      ).join(""),
    stage: (uri, name) => inboxBridge!.stage(uri, name),
  };
  return prepare(library, source, files, save, runtime);
}
