# Development progress

2026-12-13 export file actions. Tapping a completed export filename or its overflow button opens a file menu. The updated Android bridge uses FileProvider read grants with ACTION_VIEW for Open with and a bounded streaming copy to ACTION_CREATE_DOCUMENT for Save to device. Picker cancellation is a no-op, copy failures attempt partial-file cleanup, and operations are restricted to this app's managed MP4 directory. Older native clients retain the existing system Share action until rebuilt. Mobile TypeScript, all 57 tests and Android :app:compileDebugKotlin pass. System chooser and save-dialog behavior require a rebuilt client and device verification; no APK was installed during this change.

2026-12-13 studio layout and export-state redesign. The studio now uses a fixed compact header/action bar, collapsed source chooser, three-way output selector and inline trim/audio tools. Export results are compact rows with explicit queued/exporting/ready/failed/saved states, measured output size, an accessible progress bar and contextual preview/save/retry actions. The main action changes from Export video to Save copy for an unsaved result. Processing logic and per-job save guards are retained. Mobile TypeScript and all 52 tests pass. A synthetic mobile component fixture verifies the fixed action bar in the viewport, source/output/audio changes, trim validation, failure/retry, processed preview, saving feedback and 320/390/412 pixel widths. Rendered fixture screenshots were inspected. Native codec playback and final device visual confirmation remain pending because ContentHub was not foreground during the read-only device check.

2026-12-13 processing output normalization. Managed native output paths now resolve to the same Expo file URI used by the library, supporting file:/, file:/// and absolute app-private paths across user-0 aliases. Filename and exact managed-directory validation remain enforced. Failed jobs offer Retry processing with the same source and settings. All 52 tests and mobile TypeScript pass. The installed app's canonical media directory was checked with run-as; successful native processing, preview and save still require an end-to-end device run.

2026-12-13 Media studio previews. A single library video is selected on opening. Selected sources show a native video player with play/pause, seeking and fullscreen controls, and picker rows show managed thumbnails when available. Completed jobs expose a processed-result preview before saving. Switching to the result unmounts the source player and backgrounding pauses playback. The player is also reused by content details, with loading and playback-error feedback. Mobile TypeScript, all 51 tests, Android JavaScript export and an isolated source/output preview-switching fixture pass. The fixture mocks native video playback, so actual decoding and playback controls still require device confirmation.

2026-12-13 populated-library correction. Import and Media studio actions are pinned outside the scrolling list, reselecting Smart Inbox scrolls to the top, and cards use a consistent thumbnail ratio, a two-line title, explicit missing-caption feedback and aligned action rows. A follow-on processing error exposed Android canonical file URI aliases. The managed-media guard now accepts user-0 /data/data and /data/user/0 representations of this app's media directory while rejecting other apps, other users, nested paths and traversal. All 51 tests and mobile TypeScript pass. The final populated-library layout and successful device video export still require visual/end-to-end confirmation.

2026-12-13 Android processing compatibility fix. The runtime shown in the user screenshot lacks AbortSignal.throwIfAborted. Native video processing now checks signal.aborted before starting and after completion while retaining native cancellation events and polling cleanup. Four regression tests exercise signals without that method, prior cancellation, cancellation during processing and native failures. All 40 tests and mobile TypeScript pass. Actual codec output on the connected phone remains unverified for this fix.

2026-12-13 Media studio usability pass. Video selection comes first. Goal cards explain compression, MP4 conversion and remux, with optional trim/audio/resolution controls collapsed. An empty library links directly to Import. Processing exposes a progress bar and explicit save-copy action, with duplicate-save protection and duration-bound trim validation. Mobile TypeScript, 36 existing tests and the Android JavaScript export pass. An isolated browser fixture verified selection, goal choices, optional edits, invalid trim input, synthetic processing failure, empty-library import and widths of 320/390/412 pixels. The expanded-form interaction check used a taller viewport because the adapter does not fully reproduce native scrolling. Actual Android codec output, the new expanded form with the native keyboard, and larger accessibility text remain unverified.

2026-12-13 mobile UI refresh. The library now has a compact brand header, item count, inline selection action, collapsible Inbox sources, horizontally scrolling status chips, a channel filter sheet, filter reset and contextual empty results. Refined shared native card corners, active navigation indicators and status-bar contrast. English/Vietnamese copy covers the new controls. Existing import, media, publishing and storage logic is retained. Mobile TypeScript and all 36 existing tests pass, and the Android JavaScript export succeeds. The connected Android development client was used to inspect the empty library and channel filter sheet and exercise status filtering and reset. Populated-library rendering, broader widths, TalkBack and larger-text coverage remain unverified. No release APK was built.

2026-12-02: web0.3.2 and Android0.3.1 previews packaged separately. Atomic revision guards now cover cleanup as well as metadata/media saves; complete ZIP backups include media with integrity checks and staged/atomic restore. Android streams bounded archives and reconnects restored source folders through the system picker. Thirty-six unit tests, strict types, production exports, 17 distinct browser regressions (final selector fix repeated), six new backup theme/width axe states, actual Gradle release, APK inspection and packaged web smoke passed. Full/prod dependency audits zero advisories. See PREVIEW_2026-12-02.md and validation/receipts. Device sharing/restore/TalkBack and production signing remain unverified.

2026-12-02 web concurrency fix: all metadata/media writes compare the loaded revision atomically before storage changes. Three new regressions and all 14 production browser tests pass; drafts survive rejected stale saves, legacy records remain readable, and quota rollback remains covered. See VALIDATION_WEB_CONCURRENCY_0.3.2.md. Native portability and full backup/restore are still in progress.

2026-12-01 web 0.3.1: per-photo carousel repair preserving other photos and draft edits; staged images commit atomically and discard does not alter stored data. Twenty-six shared tests, typechecks/format, production export, six selected browser regressions (including quota rollback), two offline tests and six new carousel axe states passed. Separate static preview packaged, source baseline and Android APK preserved. See VALIDATION_WEB_0.3.1.md.

## Current: P0 preview 0.3.0 (2026-12-01)

Android Smart Inbox, persistent SAF sources, incremental discovery, system media picking, incoming/outgoing multiple-file sharing, ordered photo carousels, structured captions and configurable channel suggestions are implemented. Shared schema V3 migrates V1/V2 without changing storage identities. Manual per-channel publishing confirmation remains required; prepared text is preserved with the task.

Current evidence: 26 shared tests, seven browser journeys, two production/offline tests, strict TypeScript across all packages, production web/Android JS exports and native release-variant compilation pass. The arm64 preview APK has an embedded bundle and is signed with the existing development key; it runs without Metro. See [validation](VALIDATION_P0.md), [artifact receipt](android-p0-artifact.json), [installation/device checks](P0_ANDROID_PREVIEW.md) and [implemented scope/remaining refinements](P0_DELIVERY.md).

Physical Redmi/TikTok sharing, native rendered/accessibility QA, owner signing and productivity measurement remain unverified. No public release was performed. The V1/V2 sections below are historical.

Started 2026-11-30; validation completed 2026-12-01. Functional local applications are implemented. Production release remains subject to physical-device checks and owner signing.

## Implemented

- Batch/folder/ZIP import, conservative filename matching, bounded local DOCX/TXT extraction, Unicode/emoji/paragraph/credit preservation and explicit review.
- Local media library, previews/thumbnails, editing, channel management, templates, duplicate hashing and missing-file relinking.
- Per-channel pending/scheduled/published/cancelled tasks, manual publication confirmation and history.
- Native caption copy/media share/app launch, publishing reminders, metadata export/restore and managed-file cleanup.
- English/Vietnamese UI, light/dark/system appearance, native theme/language controls and Android shortcuts.
- Offline installable web exports, isolated app storage, original app icons, CI, run scripts and documentation.
- Signed arm64 debug development-client APKs staged in artifacts/android; automatic Android OS backup disabled.

## Verified

- Strict web/mobile/core TypeScript.
- 5 shared domain/security tests.
- 1 complete browser journeys plus one production offline journey.
- 360/768/1440 px web screenshots, dark theme and language/enum-value checks.
- Next.js production export, Android JS export and native Gradle debug compilation.
- APK signature, app identity, ABI and disabled OS backup.

See [VALIDATION.md](VALIDATION.md), [artifact receipt](android-debug-artifact.json) and [screenshots](screenshots).

## Design adaptations

A compact shared core replaces empty feature packages. Native scheduling uses a chronological queue instead of a dense month grid. Captions stay plain text with preserved paragraphs and attribution, matching the manual social-publishing workflow. There is no backend or automatic cross-app data exchange. Technical dependency diagnostics and OS-owned dialogs may use their own language.

## Remaining release validation

- Physical Android real MP4 playback/sharing to the installed TikTok version, cancelled sharing, folder permissions and reminders.
- Native rendered UI, TalkBack, large text, gestures and phone-specific accessibility checks.
- Owner-signed standalone release APK/AAB. Current APKs are development clients and use pnpm.cmd mobile.
- iOS build/device testing requires macOS/Xcode.

Optional P2 cloud sync, cross-app integrations, Gmail discovery or AI features remain outside this local release. No device-only acceptance criteria are marked passed.


## V2 update (2026-12-01)

See [V2 implementation report](IMPLEMENTATION_REPORT_V2.md), [upgrade plan](UPGRADE_PLAN_V2.md), and [current validation](VALIDATION_V2.md). V2 retains local storage and app identities, migrates validated V1 payloads to schemaVersion 2, and adds the product-specific workbenches and workflows described in the report. Existing V1 evidence above is historical; do not confuse it with V2 release verification.

Mobile export naming (2026-12-13): Device save suggestions and processed library filenames now use ContentHub_<title>.mp4 without duplicating the prefix. New native processing outputs also carry ContentHub_ so opening/sharing retains the app identity. Existing originals remain unchanged. Validation: 58 tests passed and mobile TypeScript passed. Native filename change requires a client rebuild; device saving was not tested and no release was built.
