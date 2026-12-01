import { readDocument as fallback, limits } from "@content/core/import-engine";
import type { FileEntry } from "@content/core";
export async function readDocument(file: FileEntry): Promise<string> {
  if (file.size > limits.document)
    throw Error("Caption document exceeds 10 MB.");
  if (typeof Worker === "undefined") return fallback(file);
  const bytes = new Uint8Array(await file.bytes());
  if (bytes.length > limits.document)
    throw Error("Caption document exceeds 10 MB.");
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL("./document.worker.ts", import.meta.url));
    const done = () => {
      clearTimeout(timer);
      worker.terminate();
    };
    const timer = setTimeout(() => {
      done();
      reject(Error("Caption processing took too long. Check the document."));
    }, 20000);
    worker.onmessage = (
      event: MessageEvent<{ text?: string; error?: string }>,
    ) => {
      done();
      if (event.data.error) reject(Error(event.data.error));
      else resolve(event.data.text ?? "");
    };
    worker.onerror = () => {
      done();
      reject(
        Error(
          "Could not read this caption document. Try exporting it as UTF-8 text.",
        ),
      );
    };
    worker.postMessage(
      { bytes: bytes.buffer, docx: /\.docx$/i.test(file.name) },
      [bytes.buffer],
    );
  });
}
