import fs from "node:fs/promises";
import path from "node:path";
import {execFileSync} from "node:child_process";
import { createHash } from "node:crypto";
const target = path.resolve("artifacts/web/content-hub-0.3.2-preview");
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
  '@echo off\r\ncd /d "%~dp0"\r\nnode serve.mjs 3512\r\npause\r\n',
);
await fs.writeFile(
  path.join(target, "README.txt"),
  "Content Hub web preview 0.3.2. Developed by TPT.\nRequires installed Node.js 22+ and a modern browser. Run Start_Content_Hub.cmd, then open http://127.0.0.1:3512 . Server is loopback only and applies generated CSP/security headers.\nBrowser data is scoped to its origin: a new port has a separate library. Use the complete ZIP backup (up to 256 MB media / 499 files) or metadata export to transfer your library. Content ZIP/JSON backups are not encrypted; no existing origin/data is removed.\nShared core is 0.3.1. Android preview 0.3.1 is a separate artifact with independent device validation; old APKs are preserved. This is a local web preview, not an owner-signed/public release. Review FFmpeg notices before external distribution.\n",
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
  "docs/web-0.3.2-artifact.json",
  JSON.stringify(
    {
      version: "0.3.2",
      sourceCommit: execFileSync("git",["rev-parse","HEAD"],{encoding:"utf8"}).trim(),
      platform: "web",
      path: path.relative(process.cwd(), target),
      nodeRequired: "22+",
      server: "loopback 127.0.0.1:3512",
      schemaVersion: 3,
      androidVersion: "0.3.1 separate preview; 0.3.0 protected",
      filesSha256: files,
    },
    null,
    2,
  ),
);
console.log(target);
