# FFmpeg integration and provenance

Browser wrapper @ffmpeg/ffmpeg 0.12.15, single-thread @ffmpeg/core 0.12.10, pinned by pnpm-lock.yaml integrity. The build copies the unmodified ESM client/core/WASM to same-origin public/ffmpeg; no media or private data is sent to a CDN. The engine is lazy loaded. A disposable worker gives hard cancellation and a 10-minute engine limit. Next bundlers cannot analyze the wrapper's dynamic worker branch, so the original client ESM is loaded from its generated local asset URL.

FFprobe core 0.12.10 can leave its return value at -1 after successful probing. The adapter accepts that sentinel only if a valid JSON report with a readable video stream and finite positive duration exists. Encoding still checks exit status and a nonempty output. Real MP4 browser tests verify decoded dimensions, compression, cancellation and separate output saving.

The precompiled core declares GPL-2.0-or-later. Upstream source/build recipes: https://github.com/ffmpegwasm/ffmpeg.wasm and https://github.com/FFmpeg/FFmpeg . Before externally distributing this binary, complete the corresponding-source/build-material and notice obligations, including codec dependencies and the application distribution license review. The local build is not a public release; an upstream link is not claimed to discharge these obligations. See ffmpeg-artifact-v2.json for the actual installed file hashes.

Android uses official Media3 Transformer 1.8.0 rather than a native FFmpeg binary. This matches the installed Expo 55 playback stack and avoids introducing another unverified native binary distribution. Native codecs/hardware acceleration are platform controlled and require actual-device tests. iOS processing is explicitly unavailable.

Software/encoder tag clearing is opt-in and limited to those technical tags. It does not blanket-strip metadata. Signed provenance markers are rejected rather than knowingly invalidated. No TikTok/CapCut-label guarantee is made, and no attribution, licensing notice or required disclosure should be removed.
