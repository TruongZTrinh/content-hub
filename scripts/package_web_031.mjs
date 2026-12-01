import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
const target = path.resolve("artifacts/web/content-hub-0.3.1-preview");
try {
  await fs.access(target);
  throw Error("Preserve the existing versioned preview.");
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
await fs.mkdir(target, { recursive: true });
await fs.cp("apps/web/out", path.join(target, "out"), { recursive: true });
await fs.copyFile("apps/web/scripts/serve.mjs", path.join(target, "serve.mjs"));
await fs.copyFile(
  "docs/THIRD_PARTY_LICENSES.md",
  path.join(target, "THIRD_PARTY_LICENSES.md"),
);
await fs.copyFile(
  "docs/FFMPEG_INTEGRATION.md",
  path.join(target, "FFMPEG_INTEGRATION.md"),
);
await fs.writeFile(
  path.join(target, "Start_Content_Hub.cmd"),
  '@echo off\r\ncd /d "%~dp0"\r\nnode serve.mjs 3511\r\npause\r\n',
);
await fs.writeFile(
  path.join(target, "README.txt"),
  "Content Hub web preview 0.3.1. Developed by TPT.\nRequires installed Node.js 22+ and a modern browser. Run Start_Content_Hub.cmd, then open http://127.0.0.1:3511 . Server is loopback only and applies generated CSP/security headers.\nBrowser data is scoped to its origin: a new port has a separate library. Use encrypted/metadata backup transfer as appropriate; no existing origin/data is removed.\nAndroid/core remain 0.3.0. The old APK is preserved. This is a local web preview, not an owner-signed/public release. Review FFmpeg notices before external distribution.\n",
);
const files = {};
async function walk(folder) {
  for (const item of await fs.readdir(folder, { withFileTypes: true })) {
    const file = path.join(folder, item.name);
    if (item.isDirectory()) await walk(file);
    else
      files[path.relative(target, file).replaceAll("\\", "/")] = createHash(
        "sha256",
      )
        .update(await fs.readFile(file))
        .digest("hex");
  }
}
await walk(target);
await fs.writeFile(
  "docs/web-0.3.1-artifact.json",
  JSON.stringify(
    {
      version: "0.3.1",
      platform: "web",
      path: path.relative(process.cwd(), target),
      nodeRequired: "22+",
      server: "loopback 127.0.0.1:3511",
      schemaVersion: 3,
      androidVersion: "0.3.0 preserved",
      filesSha256: files,
    },
    null,
    2,
  ),
);
console.log(target);
