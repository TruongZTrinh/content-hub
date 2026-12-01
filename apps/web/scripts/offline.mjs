import { readdir, writeFile } from "node:fs/promises";
async function walk(dir) {
  let out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = dir + "/" + e.name;
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (!p.endsWith(".map") && !p.endsWith("sw.js") && !p.endsWith(".d.ts") && !p.endsWith(".ts"))
      out.push(p.replace(/^out/, ""));
  }
  return out;
}
const assets = await walk("out");
await writeFile(
  "out/sw.js",
  `const CACHE='content-hub-'+${Date.now()}; const ASSETS=${JSON.stringify(assets)}; self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&k.startsWith('content-hub-')).map(k=>caches.delete(k))))));self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===self.location.origin)e.respondWith(fetch(e.request).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('/index.html'):Response.error()))));});`,
);
