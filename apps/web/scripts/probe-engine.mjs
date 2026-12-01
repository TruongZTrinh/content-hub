import { chromium } from "@playwright/test";
import { readFile } from "node:fs/promises";
const browser = await chromium.launch({ channel: "msedge", headless: true });
const page = await browser.newPage();
page.on("pageerror", e => console.log("PAGE", e.message));
try {
  await page.goto("http://127.0.0.1:3300/?view=processing");
  const bytes = [...await readFile("tests/fixtures/example.mp4")];
  const result = await page.evaluate(async bytes => {
    const { FFmpeg } = await import("/ffmpeg/client/index.js");
    const ff = new FFmpeg(); const logs = [];
    ff.on("log", ({message}) => logs.push(message));
    await ff.load({ coreURL: location.origin + "/ffmpeg/ffmpeg-core.js", wasmURL: location.origin + "/ffmpeg/ffmpeg-core.wasm" });
    await ff.writeFile("input.mp4", new Uint8Array(bytes));
    const code = await ff.ffprobe(["-v", "error", "-show_format", "-show_streams", "-of", "json", "-o", "probe.json", "input.mp4"]);
    let output; try { output = await ff.readFile("probe.json", "utf8"); } catch(e) { output=String(e); }
    ff.terminate(); return { code, logs, output };
  }, bytes);
  console.log(JSON.stringify(result));
} finally { await browser.close(); }
