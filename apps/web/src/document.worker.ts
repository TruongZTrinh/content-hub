import { extractDocx } from "@content/core/import-engine";
self.onmessage = async (
  event: MessageEvent<{ bytes: ArrayBuffer; docx: boolean }>,
) => {
  try {
    const bytes = new Uint8Array(event.data.bytes);
    const text = event.data.docx
      ? await extractDocx(bytes)
      : new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    self.postMessage({ text });
  } catch (error) {
    self.postMessage({
      error:
        error instanceof Error
          ? error.message
          : "Could not read this caption document.",
    });
  }
};
