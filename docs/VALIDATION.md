# Validation receipt

Date: 2026-12-01 (Asia/Bangkok). Fixtures are synthetic.

| Check | Result | Evidence |
| --- | --- | --- |
| Strict TypeScript | Pass | core, web and mobile; final native safeguards also checked separately |
| Shared domain/security tests | Pass | 5 tests: matching, Unicode DOCX, archive safety, per-channel publication and integrity |
| Browser journeys | Pass | 1 journey: MP4/TXT import, editing, channel task publication, themes and language |
| Responsive web | Pass | 360, 768 and 1440 px, no document overflow; screenshots in docs/screenshots |
| Production static export | Pass | apps/web/out with manifest, PNG/SVG icons and generated service worker |
| Offline restart | Pass | production export, networking disabled, persisted channel restored |
| Android JS export | Pass | apps/mobile/dist; native TypeScript checked |
| Expo native prebuild | Pass | SQLCipher flag, launcher shortcut and app identity configuration generated |
| Android native APK | Pass | arm64 debug client; APK v2 signature and disabled OS backup verified; docs/android-debug-artifact.json |
| Physical phone / TalkBack / native visual QA | Not tested | no connected Android device |
| iOS build | Not tested | Windows workstation |
| Owner-signed production APK/AAB | Not created | debug development clients are provided separately |

## Security scope

Automated account crypto tests verify randomized IVs, wrong-key/tamper rejection and browser/native backup protocol compatibility. They do not certify device key storage or replace an independent security review. Native SQLCipher checks fail closed in source; confirm cipher_version and actual encrypted storage on a phone before using real account records.

The final native app configuration disables automatic Android OS backup. Backups/transfers are explicit. Content metadata restoration cannot authorize reading/deleting files outside its managed media directory.

## Dependency audit

The retained pnpm audit snapshot is docs/dependency-audit.json. Direct high-severity parser/schema advisories were patched. Remaining recorded findings:

- minimatch: moderate; apps__mobile>expo>@expo/config>glob>minimatch.

These paths are in Expo configuration tooling. Recheck advisories when updating the pinned SDK; no claim of a zero-advisory dependency graph is made. Metro also emits a Noble hashes export-resolution fallback warning; portable backup crypto uses explicit Expo random bytes and its protocol tests pass.

## Reproduce

Run pnpm.cmd typecheck, pnpm.cmd test, pnpm.cmd test:e2e, pnpm.cmd build, then pnpm.cmd test:offline. Browser tests use Edge locally and Chromium in CI. Native APK assembly uses an Expo prebuild and Gradle assembleDebug for arm64-v8a. Native debug clients need the Metro development server (pnpm.cmd mobile).

## Review notes

Self-review applied the installed UI skills and Web Interface Guidelines. Captured desktop/mobile hierarchy, readable controls, dark theme, error recovery and main journeys were inspected. Native rendering and receiving-app share behavior remain unverified. Browser-native file chooser strings and technical library diagnostics follow the browser/library rather than the app translation dictionary.
