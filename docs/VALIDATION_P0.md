# Content Hub 0.3.0 P0 validation

Date: 2026-12-01. This receipt supersedes historical V1/V2 evidence for the changed P0 workflows. No Android device was connected (`adb devices` returned an empty device list).

## Automated checks

| Check | Result | Evidence |
| --- | --- | --- |
| Strict TypeScript | Pass: core, mobile, web | `pnpm.cmd typecheck`, exit 0 |
| Shared tests | Pass: 26 tests in four files | `pnpm.cmd test`, including eight injected-adapter discovery tests |
| Browser journeys | Pass: seven tests | `pnpm.cmd test:e2e`, final complete run: 52.7 seconds |
| Production offline | Pass: two tests | `pnpm.cmd test:offline`: saved library reload and local FFmpeg processing under exported CSP |
| Production builds | Pass: web static export and Android JavaScript export | `pnpm.cmd build`, exit 0; `p0-production-build.log` |
| Native debug compilation | Pass | `android-p0-build.log` |
| Native standalone release-variant compilation | Pass, exit 0 | `android-p0-final-build.log`; initial release compilation also retained in `android-p0-standalone-build.log` |
| APK signature/package/ABI/bundle | Pass | `android-p0-artifact.json`; APK Signature Scheme v2 verifies, package `com.personal.contenthub`, versionCode 3, arm64-v8a, embedded bundle 2,770,908 bytes |
| Physical Android/TikTok | Not tested | No connected phone/emulator; native compilation is not device QA |

The standalone preview is 43,815,478 bytes, signed with the existing repository development key. It does not require Metro. Its SHA-256 is `10cd2c0e9611717d500dc5ae9d6e2c588bab3fde3050f4473a884a218c2e3080`. It is not an owner-signed store release. No credentials or production signing keys were created or exported.

## Tested behavior

Shared tests cover normalized/path-isolated matches, ordered images, duplicate-number and caption ambiguity, exact-caption precedence, Unicode DOCX extraction, ZIP traversal/compression/XML protections, metadata parsing, configured channel rules and ties, language-only rejection, incomplete files, media signatures, V1/V2 migration, future-schema rejection and independent publication confirmation.

Discovery tests use synthetic in-memory file adapters. They verify captions arriving after images, no re-read of unchanged media, retained manual edits, retained published snapshots, file-copy rollback after a failed save, cross-source duplicate detection, explicit multi-image incoming batches, preservation of managed images when source photos move and no recreation of manually deleted unchanged content. These tests exercise the shared pipeline, not Android provider behavior.

Browser tests import real synthetic MP4 and generated PNG fixtures. The new carousel journey verifies rules-based channel selection, persisted ordering after reload, duplicate protection, an ordered ZIP when browser sharing fails, and persisted per-channel publishing text. A spoofed JPEG never commits. Existing editing, per-channel confirmation, organization, media processing, cancellation and original-preservation journeys pass.

## Rendered interface review

The actual Next.js application was launched in Microsoft Edge. Screenshots were generated at 360, 768 and 1440 CSS pixels, with light/dark library coverage and reduced-motion checks. Automated WCAG-tagged axe checks passed for the tested library, processing workspace and carousel dialog. This is automated evidence, not accessibility certification.

The 360px filters initially overflowed after adding Inbox categories; wrapping was corrected and the no-horizontal-overflow assertions now pass. The initial carousel duplicated its first image above the ordered list; that preview was removed. Actual 360px and 1440px carousel screenshots were opened and visually inspected. Native screenshots, TalkBack and physical large-text behavior were not inspected.

The first browser share attempt exposed a platform error despite `canShare` returning true. The implementation now falls back to download/ordered ZIP for share failures, treats an explicit cancellation separately, and permits media preparation when clipboard permission fails. The final seven-test run includes the failed-share ZIP path. No sharing result automatically marks a publication complete.

## Limits and release decision

P0 has working implementation and automated/build evidence. Device acceptance remains open: SAF grant/revocation, launch/resume under Redmi battery management, MediaStore Photo Picker, real incoming shares, multiple-image target compatibility, account verification, cancelled shares and the complete manual publishing round trip. No productivity timings or classification accuracy percentages were measured.

Read P0_DELIVERY.md for further refinements and platform boundaries. No public deployment or store publication was performed.
