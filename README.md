<p align="center">
  <img src="docs/assets/content-hub-icon.png" width="88" alt="Content Hub icon" />
</p>

# Content Hub

**Prepare content locally. Publish with intent.**

A local content library and manual publishing assistant. Match media with caption files, preserve attribution, prepare ordered carousels, and track publication separately for each channel. Next.js web and Expo / React Native Android clients share validated TypeScript domain logic.

[![Validate](https://github.com/TruongZTrinh/content-hub/actions/workflows/ci.yml/badge.svg)](https://github.com/TruongZTrinh/content-hub/actions/workflows/ci.yml)

Part of [Productivity Suite](https://github.com/TruongZTrinh/productivity-suite), developed by [TruongZTrinh](https://github.com/TruongZTrinh).

## Preview

**Android 0.3.1 / web 0.3.2 development previews.** Latest work adds complete media backups, staged restore, and atomic rejection of stale browser writes and cleanup. Web and Android keep independent libraries; synchronization is not implemented.

<img src="docs/screenshots/v2-library-light-1440.png" width="840" alt="Content Hub browser library with a synthetic test video, channel filters, search and publishing queue navigation" />

<details>
<summary>Media studio and carousel review</summary>

<img src="docs/screenshots/v2-media-studio-desktop.png" width="840" alt="Local media studio with export presets, trim, size, audio and separate-output controls" />
<img src="docs/screenshots/carousel-031-light-1440.png" width="840" alt="Carousel editor with synthetic photos, caption and attribution fields and atomic Save/Cancel controls" />

</details>

These are actual browser QA screenshots with synthetic content; the library/media-studio images predate the latest backup patch. This source publication does not include APKs, hosted applications, or packaged downloads. Historical artifact links refer to local preview outputs. See [preview details](docs/PREVIEW_2026-12-02.md), [web validation](docs/VALIDATION_WEB_0.3.2.md), and [Android validation](docs/VALIDATION_ANDROID_0.3.1.md).

## Features

- **Smart Inbox:** authorized folder discovery on Android launch/resume/manual scan, configurable channel rules, and explicit review of uncertain matches.
- **Structured import:** local file/folder/ZIP workflows; DOCX, TXT and Markdown captions; ordered photo assets; original text, credits, sources and license information retained.
- **Content preparation:** searchable library, channel organization, caption templates, carousel editing, publication queue/calendar, and per-destination history.
- **Manual publishing:** copy captions or share selected media, then confirm the individual publishing task. No social login or automated posting.
- **Local media studio:** browser FFmpeg.wasm processing and Android Media3 integration, preserving originals and saving separate outputs. Advanced audio/visual controls are web-only.
- **Complete backup:** metadata and referenced media in a bounded ZIP, integrity-checked restore, fresh managed-media identities, and explicit replacement confirmation.
- **Independent clients:** local IndexedDB/Blob storage on web and SQLite/managed media on Android; light/dark themes and responsive browser layouts.

## Engineering decisions

| Decision                                | Reason                                                                                             |
| --------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Shared validated domain models          | Apply consistent import, library, channel, publication and backup rules across platform adapters.  |
| Deterministic media/caption matching    | Surface ambiguous pairs for review instead of assigning content to a guessed destination.          |
| Revision-checked browser transactions   | Reject stale-tab metadata/media writes and cleanup before they damage a newer library revision.    |
| Staged media edits and explicit Save    | Replace a single carousel photo without committing unrelated draft changes or losing other assets. |
| SHA-256 manifests and bounded restore   | Check media integrity and resource limits before activating a restored library.                    |
| Native streaming backup                 | Copy bounded archives in chunks instead of loading the entire native library into memory.          |
| Local processing and manual publication | Keep user content on device and require destination-specific confirmation.                         |

Current domain schema is **V3**, with validated V1/V2 migration and future-version rejection. Media and metadata lifecycles are handled separately; originals and old managed media are preserved until explicit cleanup. See [architecture](docs/ARCHITECTURE.md), [import engine](docs/IMPORT_ENGINE.md), and [P0 delivery](docs/P0_DELIVERY.md).

## Quick start: web

Requirements: **Node.js 22.12+ and pnpm 10.23.0**.

```sh
git clone https://github.com/TruongZTrinh/content-hub.git
cd content-hub
pnpm install --frozen-lockfile
pnpm dev
```

Open **http://127.0.0.1:3300**. First use creates an empty library. Add a channel, import matching media/caption files, review matches, and save. On Windows PowerShell, use `pnpm.cmd` if execution policy blocks `pnpm.ps1`.

To build and serve the static web application locally:

```sh
pnpm --filter @content/web build
pnpm --dir apps/web exec node scripts/serve.mjs 3400
```

Open **http://127.0.0.1:3400**. The export is `apps/web/out`. Localhost or HTTPS is required for PWA/offline features. The included server applies the generated production security headers. Build/dev scripts prepare same-origin media-engine assets from pinned dependencies; generated FFmpeg assets are excluded from Git.

## Android development

Use an **Expo development build**, not Expo Go. Install JDK 21, the Android SDK required by the pinned Expo version, and an emulator or USB-debugging device. Set `JAVA_HOME` and `ANDROID_HOME` or `ANDROID_SDK_ROOT` for your machine.

After installing workspace dependencies:

```sh
pnpm --dir apps/mobile exec expo prebuild --platform android --no-install
pnpm android
```

Use `pnpm mobile` when starting Metro separately. Do not use `--clean` against a native project containing signing configuration you need to retain. Tracked plugins reproduce native inbox, media and backup integrations.

The bounded Windows release helper requires Python 3 and the generated native project:

```sh
python scripts/build-android-preview.py
```

Generated APK: `apps/mobile/android/app/build/outputs/apk/release/app-release.apk`. The helper does not overwrite versioned preview artifacts. Existing local previews use development signing; no owner production signing or store release is established.

## Backup and data boundaries

| Limit                               | Web    | Android |
| ----------------------------------- | ------ | ------- |
| Aggregate media per complete backup | 256 MB | 1 GB    |
| Individual media file               | 250 MB | 250 MB  |
| Media entries, including thumbnails | 499    | 499     |
| Metadata                            | 50 MB  | 10 MB   |

**Content ZIP/JSON backups are not encrypted.** Metadata-only export does not include media; use a complete ZIP for a media-inclusive transfer. A native archive exceeding browser limits cannot be restored by the browser. Media SHA-256 values and declared sizes are verified before activation. Source folder grants do not transfer and must be reauthorized through the destination device's system picker.

Cancellation, corrupt input, quota failure and stale browser writes preserve the active library. Successful replacement retains old managed media until explicit cleanup. Native process interruption may leave app-owned cache/orphan files; it is not a proven crash-recovery workflow. See [security](docs/SECURITY.md) and the versioned validation notes.

## Checks and evidence

```sh
pnpm format:check
pnpm typecheck
pnpm test
pnpm exec playwright install chromium
pnpm test:e2e
pnpm build
pnpm test:offline
```

Local browser tests use Microsoft Edge; CI uses Chromium. `pnpm build` creates the static web export and an Android JavaScript/assets export, not an APK. GitHub Actions runs formatting, strict types, tests, browser journeys, exports, and offline checks; the badge reports its actual result.

The latest local milestone recorded **36 unit tests** (31 shared plus five native activation-boundary controller cases), strict types, production web/Hermes exports, browser backup/concurrency regressions, actual packaged web smoke, and an ARM64 Gradle build with APK inspection. Earlier full browser runs and subsequent corrected-selector repeats are distinguished in [web validation](docs/VALIDATION_WEB_0.3.2.md); no new GitHub CI pass is inferred from those local results.

Compilation and controller tests do not establish Android OS behavior. Physical-device SAF discovery, native streaming restore/low-disk handling, cross-platform backup interoperability on a phone, real social-app sharing, lifecycle behavior, TalkBack, and owner signing remain acceptance work. See [development progress](docs/DEVELOPMENT_PROGRESS.md).

## Media engine and distribution

The browser uses FFmpeg.wasm with pinned engine dependencies; Android uses Media3 and platform codecs, with no native FFmpeg binary bundled. Originals are retained. Technical encoder-tag clearing is limited and opt-in; there is no guarantee of removing platform labels, and required attribution/disclosures must be preserved.

This repository excludes generated FFmpeg binaries and packaged web/native artifacts. Before distributing a built browser application containing the GPL-declared core, review corresponding-source/build-material and notice obligations. The existing documentation does not claim that upstream links alone complete those obligations. See [FFmpeg integration](docs/FFMPEG_INTEGRATION.md) and [third-party notices](docs/THIRD_PARTY_LICENSES.md).

## Repository structure

```text
apps/web/               Next.js UI, IndexedDB storage, media processing and browser tests
apps/mobile/            Expo / React Native UI, Kotlin adapters and generation plugins
packages/core/          Validated library, import, discovery, backup and media rules
scripts/                Build, packaging and verification helpers
docs/                   Architecture, release evidence, security and screenshots
```

No backend, separate analytics SDK, automatic social login, automated posting, or cross-device synchronization is implemented. Android AdMob integration is consent-gated and test-only by default; Google Mobile Ads may use device/network information when enabled. Local media/captions are not passed to ad requests. See [Android ads setup and remaining verification](docs/ADMOB_ANDROID.md). The previews are not represented as production-ready.
