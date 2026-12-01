# Content Hub web 0.3.1

Replace an individual carousel photo from content details while preserving other photos, order, caption edits and publication records. The previous generic relink could collapse the entire carousel into one file; carousels now offer a Replace photo control for each image. Replacements remain in memory until Save changes commits referenced blobs and library state together. Cancel/discard leaves stored content unchanged.

Only PNG/JPEG/WebP photos are accepted, with signature/decode checks, 25 MB per replacement, 100 MB staged total and 40-megapixel decoded-image limit. Limits are checked before persistence; the pixel limit follows browser decoding and is not a hardened pre-decode sandbox. Source media is never overwritten. Previously managed blobs remain available; orphan cleanup is separate work.

Root/web version 0.3.1; Android and shared core remain 0.3.0. Schema V3 and browser database identity are unchanged. The Android APK and its historical reports are preserved. Baseline source is local Git commit `5562743`.

Local static preview: `artifacts/web/content-hub-0.3.1-preview/Start_Content_Hub.cmd`, requires installed Node 22+, then open `http://127.0.0.1:3511`. Generated security headers are applied by the loopback-only server. Browser libraries are scoped to their origin: a new port has separate data. Updating the same original host/origin retains its existing library; no old origin is cleared. Export/import an appropriate backup when intentionally moving origins.

See [current validation](VALIDATION_WEB_0.3.1.md) and [file hashes](web-0.3.1-artifact.json). This local preview has not been publicly distributed; FFmpeg license/source obligations still apply before external distribution.
