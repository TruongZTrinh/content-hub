import JSZip from "jszip";
import { XMLParser, XMLValidator } from "fast-xml-parser";
import type { FileEntry } from "./index";
interface EntryStream {
  on(event: "data", callback: (chunk: Uint8Array) => void): EntryStream;
  on(event: "error", callback: (error: Error) => void): EntryStream;
  on(event: "end", callback: () => void): EntryStream;
  pause(): void;
  resume(): void;
}
export const limits = {
  files: 500,
  entry: 250 * 1024 * 1024,
  total: 1024 * 1024 * 1024,
  document: 10 * 1024 * 1024,
  xml: 20 * 1024 * 1024,
  ratio: 200,
};
export function safePath(name: string) {
  return (
    !name.startsWith("/") &&
    !/^[a-z]:/i.test(name) &&
    !name
      .replace(/\\/g, "/")
      .split("/")
      .some((p) => p === "..") &&
    !name.includes("\0")
  );
}
export async function unpack(
  bytes: Uint8Array,
  docx = false,
): Promise<FileEntry[]> {
  if (bytes.length > limits.total) throw Error("Archive exceeds 1 GB.");
  const zip = await JSZip.loadAsync(bytes),
    entries = Object.values(zip.files).filter((f) => !f.dir);
  if (entries.length > limits.files)
    throw Error("Archive has too many files (maximum 500).");
  let total = 0;
  const files: FileEntry[] = [];
  for (const e of entries) {
    const entry = e as typeof e & {
      unsafeOriginalName?: string;
      _data?: { uncompressedSize: number; compressedSize: number };
    };
    if (!safePath(entry.unsafeOriginalName ?? e.name))
      throw Error("Archive contains an unsafe path.");
    const size = entry._data?.uncompressedSize;
    if (size === undefined) throw Error("Archive sizes cannot be verified.");
    total += size;
    if (
      size > (docx ? limits.xml : limits.entry) ||
      total > (docx ? limits.xml : limits.total) ||
      size / Math.max(1, entry._data?.compressedSize ?? 1) > limits.ratio
    )
      throw Error("Archive exceeds extraction limits.");
    files.push({
      name: e.name,
      size,
      bytes: async () => {
        return new Promise<Uint8Array>((resolve, reject) => {
          const chunks: Uint8Array[] = [];
          let received = 0,
            failed = false;
          const stream = (
            e as unknown as { internalStream(type: "uint8array"): EntryStream }
          ).internalStream("uint8array");
          stream.on("data", (chunk) => {
            if (failed) return;
            received += chunk.length;
            if (
              received > size ||
              received > (docx ? limits.xml : limits.entry)
            ) {
              failed = true;
              stream.pause();
              chunks.length = 0;
              reject(Error("Archive entry exceeds its declared size."));
              return;
            }
            chunks.push(chunk);
          });
          stream.on("error", reject);
          stream.on("end", () => {
            if (failed) return;
            if (received !== size) {
              reject(Error("Archive entry size mismatch."));
              return;
            }
            const data = new Uint8Array(received);
            let offset = 0;
            for (const chunk of chunks) {
              data.set(chunk, offset);
              offset += chunk.length;
            }
            resolve(data);
          });
          stream.resume();
        });
      },
    });
  }
  return files;
}
export async function extractDocx(bytes: Uint8Array): Promise<string> {
  if (bytes.length > limits.document) throw Error("DOCX exceeds 10 MB.");
  const files = await unpack(bytes, true),
    doc = files.find((f) => f.name === "word/document.xml");
  if (!doc) throw Error("Missing DOCX document XML.");
  const xml = new TextDecoder().decode(await doc.bytes());
  if (/<!DOCTYPE|<!ENTITY/i.test(xml))
    throw Error("External entities are not supported.");
  if (XMLValidator.validate(xml) !== true)
    throw Error("The DOCX contains malformed XML.");
  const tree = new XMLParser({
    preserveOrder: true,
    ignoreAttributes: false,
    trimValues: false,
    processEntities: true,
  }).parse(xml) as Record<string, unknown>[];
  function walk(nodes: unknown): string {
    if (!Array.isArray(nodes)) return "";
    return nodes
      .map((node) => {
        if (typeof node !== "object" || !node) return "";
        return Object.entries(node)
          .map(([key, value]) =>
            key === "#text"
              ? String(value)
              : key === "w:tab"
                ? "\t"
                : key === "w:br" || key === "w:cr"
                  ? "\n"
                  : key === "w:p"
                    ? walk(value) + "\n"
                    : key === "w:tc"
                      ? walk(value) + "\t"
                      : walk(value),
          )
          .join("");
      })
      .join("");
  }
  return walk(tree).replace(/\n$/, "");
}
export async function readDocument(f: FileEntry) {
  const bytes = await f.bytes();
  if (bytes.length > limits.document)
    throw Error("Caption document exceeds 10 MB.");
  return /\.docx$/i.test(f.name)
    ? extractDocx(bytes)
    : new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}
