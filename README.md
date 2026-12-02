# Content Hub

Latest local previews (2026-12-02): Android **0.3.1** and web **0.3.2**, with complete media backups and protection against stale-tab writes/cleanup. See [preview files and limits](docs/PREVIEW_2026-12-02.md). Existing APKs and browser origins are preserved; physical-device acceptance and owner signing remain pending.

Latest web-only patch: **0.3.1**, per-photo carousel replacement with atomic Save and safe discard. [Release/preview](docs/RELEASE_WEB_0.3.1.md), [current evidence](docs/VALIDATION_WEB_0.3.1.md). Android/core remain 0.3.0; the existing APK is preserved.

A local content library and manual publishing assistant. Match media and caption files, prepare posts, and track publication separately for each channel.

## P0 preview: 0.3.0

Android now has a Smart Inbox with persistent authorized folders, launch/resume/manual scanning, incoming shares, a system photo/video picker, ordered photo carousels and native multiple-file sharing. Folder mappings and channel keywords are configurable. Caption parsing retains the original text, credits, source and license information. Publishing still requires your confirmation for each destination.

Start with **Inbox sources → Connect folder**, then **Manage sources** to map that source to a channel. Files are copied into managed storage; source files stay in place. Review captions and target accounts before sharing. **Scan now** retries discovery. Source errors and duplicate notices appear under **Manage sources**. File/folder/ZIP import remains available, including in the browser.

Version 0.3.0 writes schemaVersion 3 and migrates validated V1/V2 libraries. Older clients reject this format; keep a metadata backup and original media before upgrading. Web and Android still have independent storage. See [P0 delivery and limitations](docs/P0_DELIVERY.md) and [P0 validation](docs/VALIDATION_P0.md). Native device behavior is separate from automated or compilation evidence.

The [standalone arm64 preview APK](artifacts/android/content-hub-p0-0.3.0-preview-arm64.apk) runs without Metro. Follow the [installation and device acceptance guide](docs/P0_ANDROID_PREVIEW.md). It uses a development signing key and has not been tested on the target Redmi.

Independent TypeScript monorepo with Next.js web and Expo / React Native Android applications. There is no backend, tracking SDK, automatic social login or automatic posting.

## Run on Windows

Requires Node.js 22.12+ and pnpm 10.23.0. Use the command shim if PowerShell blocks pnpm.ps1.

```powershell
cd D:\PersonalProjects\ProductivitySuite\ContentHub
pnpm.cmd install --frozen-lockfile
pnpm.cmd dev
```

Web: http://127.0.0.1:3300. Production export: apps/web/out. Serve that directory over localhost or HTTPS to use the installable offline application. Never open index.html using file://.

```powershell
pnpm.cmd mobile
pnpm.cmd android
```

Native development requires Android Studio, Android SDK, JDK 21 and a device or emulator. Expo Go does not support the required native configuration. Build with Expo development builds. Native JavaScript export is not an APK.

## Verify

```powershell
pnpm.cmd typecheck
pnpm.cmd test
pnpm.cmd test:e2e
pnpm.cmd build
```

Browser tests use installed Microsoft Edge locally and Chromium in CI. Production build creates a static web export and an Android JavaScript bundle. See [development progress](docs/DEVELOPMENT_PROGRESS.md) for implementation and device-verification boundaries, and [testing](docs/TESTING.md) for release checks.

## Data

First use creates an empty library. Add a channel, select a folder or matching MP4/DOCX files, review matches, then save. Media is stored as browser blobs or managed native files. Metadata export does not include media; keep original files and relink them when transferring devices.

Web and mobile keep independent databases. There is no cross-device sync. No real user data is included in source or tests.

## Structure

- apps/web: responsive application, local persistence, PWA and browser journeys.
- apps/mobile: Expo Router native application and platform adapters.
- packages/core: shared validated domain models, import/business logic.
- docs: product, architecture, design, security, testing and progress.

UI work applied Premium UI/UX Engineering, UI/UX Pro Max and Frontend Design, with local Web Interface Guidelines self-review. All branding is original code-based SVG; no remote private assets or generated product screenshots are used.

## Historical Android development APK (0.2.x)

The older `artifacts/android/content-hub-debug-arm64.apk` is a signed debug development client. See docs/android-debug-artifact.json for its historical hash and package. That client requires pnpm.cmd mobile; the 0.3.0 preview linked above embeds its JavaScript instead. Neither artifact is an owner-signed store release. Android OS automatic backup is disabled; use the explicit backup tools.

Validation receipt: [docs/VALIDATION.md](docs/VALIDATION.md). Screenshots: [docs/screenshots](docs/screenshots).


## V2 upgrade

Version 0.2.0 adds redesigned web/native workspaces and expanded organization workflows. See [implementation report](docs/IMPLEMENTATION_REPORT_V2.md), [validation](docs/VALIDATION_V2.md), and [upgrade plan](docs/UPGRADE_PLAN_V2.md). Back up before upgrading; V2 opens validated V1 data, while older clients reject V2 payloads.

Open **Media studio** in the web navigation for real local FFmpeg processing. Engine files are prepared automatically by `pnpm.cmd dev` and `pnpm.cmd build`; no CDN or upload is used. Android processing requires the rebuilt development client. Advanced audio/visual controls are currently web-only.
