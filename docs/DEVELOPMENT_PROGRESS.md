# Development progress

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
