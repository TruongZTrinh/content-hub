import { readFile, readdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
async function files(dir) { const result = []; for(const e of await readdir(dir, { withFileTypes: true })) { const p = `${dir}/${e.name}`; if(e.isDirectory()) result.push(...await files(p)); else if(p.endsWith('.html')) result.push(p); } return result; }
const hashes = new Set();
for(const file of await files('out')) { const html = await readFile(file, 'utf8'); for(const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) { if(!/\bsrc=/.test(match[1]) && match[2]) hashes.add(`'sha256-${createHash('sha256').update(match[2]).digest('base64')}'`); } }
const wasm = process.argv.includes('--wasm') ? " 'wasm-unsafe-eval'" : "";
const csp = `default-src 'self'; script-src 'self' ${[...hashes].join(' ')}${wasm}; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; media-src 'self' blob:; font-src 'self'; connect-src 'self'; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'`;
const headers = { 'Content-Security-Policy': csp, 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'DENY', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=()' };
await writeFile('out/_headers', '/*\n' + Object.entries(headers).map(([k,v]) => `  ${k}: ${v}`).join('\n') + '\n');
await writeFile('out/security-headers.json', JSON.stringify(headers, null, 2));
console.log(`Production CSP: ${hashes.size} inline script hashes; arbitrary inline scripts denied.`);
