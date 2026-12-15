# Content Hub — Integrate prepared native UI (mobile only)

The Stitch HTML designs have already been converted into 27 React Native TSX screens in `docs/design/content-hub-ui/`. If the directory is elsewhere, locate it by `README.md` and `src/screenRegistry.ts`.

Do not repeat the HTML-to-React-Native conversion or design exploration. Your job is to integrate this source into the existing Content Hub mobile app and verify visual fidelity. Read workspace and local AGENTS.md, this package's README.md, and only the relevant `docs/screens/<ScreenId>.md` as you work.

## Execution

1. Audit the existing React Native app's architecture, dependencies and navigation. Keep existing user data, stores, business logic, security, platform integration, source files and working functionality intact. Do not replace the repository.
2. Mount the supplied `ContentHubDesignPreview` in a development-only route. Use existing icon, gradient, font and safe-area dependencies via adapters. Resolve missing local assets using the existing media library or authorized local assets; no runtime CDNs.
3. Verify Home, theme tokens and shared navigation against original HTML under `reference/stitch-export/`. Adjust the shared native components if necessary; preserve design structure. Do not call compilation visual QA. Keep screenshots/evidence if a native preview is available.
4. Integrate `ContentHubScreen` in connected mode, or migrate the corresponding prepared TSX into existing screen files. Read its per-screen action IDs and section anchors. Prefer typed view models and real list components at group boundaries over binding each sample card. Allowlist static labels after review, bind real data, wire actual callbacks and permissions, connect the existing navigator and persist draft state where required. Use real loading, error, empty, disabled and cancelled states. Never enable a fake or unsupported action.
5. Work in order: Home and Smart Inbox → Library, Source Folders, Package Editor and Caption Studio → Downloader, MediaTools, Lossless Editor, Re-export, Merge, Compress, Queue and Result → Accounts, Switcher, Publishing, Planner → Search, Channels, Automation, Backup, Settings, Permissions and shared overlays. Prioritize existing working core functionality. Separate new feature dependencies from UI integration. Any missing core domain feature should be implemented and tested in a focused milestone, or explicitly marked blocked; never simulate successful media processing, publishing or account switching.
6. Use real media player/timeline and supported FFmpeg/Media3 workflows for editing, not sample image-based controls. Never silently re-encode a lossless cut. Keep original inputs. Share only authorized media. Distinguish prepared/shared from actually published; require manual confirmation. Account switching must be supported, optional and user-authorized.
7. Compare rendered native screens against the original designs; correct concrete differences. Review touch targets, safe areas, keyboard, Vietnamese/English, light/dark, missing thumbnails, large text, progress/empty/error states. Do not claim native verification if unavailable. Run relevant typecheck, lint and targeted regression tests using the existing repo tooling.

## Scope / token efficiency

- Android mobile only. No web/desktop UI redesign.
- No APK/AAB release build, installers, publishing or deployment unless explicitly requested. Use existing dev previews/emulators.
- Do not regenerate converted screens from scratch. Use existing prepared source and its per-screen contracts. No repeated design research or unrelated refactoring.
- Maintain a persistent progress file listing Screen | Integrated | Real data | Actions | Native screenshot verified | Blockers. Continue autonomously through unblocked screens; use targeted fixes, not repeated redesigns.
- Preserve existing architecture; use local-first, standalone-first, integration-ready principles. Defer AutoClip, Auto Montage, optional AI and monetization.

Start integration now. Report actual implementation and test evidence separately from unverified or blocked work.
