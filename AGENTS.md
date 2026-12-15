# Content Hub contributor guidance

## UI quality

Follow the workspace UI rules in ../AGENTS.md and app-specific rules in apps/AGENTS.md. Ordinary file actions belong in a styled accessible bottom sheet, never an Alert.alert button stack. Keep copy brief and destination-specific (Save to library, Save to device, Open with), use the app palette in both themes, truncate long filenames and inspect rendered layouts before claiming visual quality. System-owned file pickers and app choosers remain native.

## Preserve the implemented mobile workflows

- Android monetization is limited to the agreed Library/Queue footer banners; keep ads away from controls, notifications and editing. Use only test ads in development, and require the explicit live-build flag in production. Gate SDK initialization/requests on Google UMP canRequestAds; preserve privacy-options access, delayed measurement, no-content-sharing requests and older-client capability checks. Do not send library content to the ad SDK, add refresh timers or introduce other ad formats without authorization. Consult docs/ADMOB_ANDROID.md and verify native toolchain compatibility before updating the pinned SDK.

- Scan/import/save feedback must not enter the header layout. Use the shared AppToast/useAppToast API above measured navigation or action bars; short translated success/info notices expire, repeated notices renew the timer and errors/progress persist until dismissed or replaced. Progress remains separate from success/error semantics. Keep editor errors beside its fixed Save action.

- Keep the publishing controls modern and task-focused: status segments, channel checkboxes and a date/time picker with readable summaries, apply/cancel/remove behavior and validated local-time conversion. Scheduling prepares reminders/queue entries; it must never imply automatic posting. Do not regress to raw timestamp text fields or stacks of generic selection buttons.

- Content Details uses progressive disclosure: preview/title/caption first, optional metadata, publishing and file actions collapsed. Keep Save changes and validation feedback fixed outside the scrolling body so saving never requires reaching the end of a long form. Preserve field values and editing actions across section toggles.

- Simple library filters use a content-height bottom sheet over the library, not the full-screen editor Sheet. Cap long channel lists and scroll their options while keeping Show results/Clear filters accessible. With no channels, show No channels added instead of a lone All channels option. Preserve selection, reset behavior, backdrop/close/Android Back dismissal and accessible return focus.

- The library is a virtualized compact list, not large preview cards with stacked buttons. Keep small thumbnails, bounded titles, concise metadata, a share action and tap-to-open Details. Caption editing, full playback and copy-only actions belong in Details. Preserve search, filters, source discovery and multi-selection.
- Media studio keeps its preview, output presets, optional trim/resolution/audio tools, fixed primary action and understandable export states. Preserve cancellation, retry, preview-before-save and duplicate-save guards. Never expose internal preset names such as remux as user-facing labels.
- Save to library creates a separate processed item with a managed thumbnail, readable title, source caption and appropriate ready/draft status. Processed cards identify themselves and show human quality/size metadata without irrelevant publishing placeholders. Recognize legacy exports conservatively for display; do not rewrite user records merely to improve presentation.
- Missing/stale video thumbnails recover locally with bounded caching and a tappable fallback. Do not replace working playback with a permanent Preview unavailable panel. Thumbnail failure must not block saving a playable export; failed saves must clean up new thumbnail files.
- Open with, Share and Save to device remain functional file actions behind the styled sheet. Save to device uses the OS folder picker; internal library storage is a different destination. Exported filenames start with ContentHub_ exactly once. Preserve managed-path validation and compatibility fallback for older native clients; communicate native rebuild requirements accurately.
- Long-press starts selection; keep Delete selected accessible above the scrolling list. Single and batch deletion require confirmation, commit metadata before cleanup, remove associated publishing tasks and delete only unreferenced managed copies/thumbnails. Preserve originals in device folders and files referenced by retained library items. Report cleanup failures instead of claiming complete cleanup.
- Preserve the original app mark and adaptive icon assets. Keep English/Vietnamese copy and light/dark themes consistent with these workflows.

Implementation entry points: apps/mobile/src/library-content-card.tsx, library-preview.tsx, processed-video.ts, video-thumbnail.ts, library-deletion.ts, media-studio.tsx, video-file-sheet.tsx and media-actions.ts; Android bridges live under apps/mobile/native. Consult docs/DEVELOPMENT_PROGRESS.md for dated evidence and remaining device checks. As of 2026-12-14, 69 unit tests and mobile TypeScript pass; browser adapters are synthetic evidence, not proof of native decoding, TalkBack, picker cancellation or device deletion. Refresh evidence after changing behavior rather than copying old claims.

Work only in this product unless the user asks otherwise. Preserve separate storage and app identities. Read docs/IMPLEMENTATION_PLAN.md and docs/DEVELOPMENT_PROGRESS.md before extending scope.

Use strict TypeScript and the pinned pnpm workspace. Keep shared domain validation in packages/core and platform APIs in adapters. Add packages only for implemented features. There is no backend.

Prioritize the primary directory/library, quick actions, responsive layouts, keyboard access, readable contrast, reduced motion and useful empty/error states. Follow docs/DESIGN_SYSTEM.md. Never substitute decorative mockups for working controls.

## Approved mobile Stitch designs

- Treat screen structure as part of design fidelity: preserve the media-led Home hero, Library grid/list modes and category filters, Publishing account rail and Queue/History distinction, grouped Settings sections and compact native editor controls. Reusing palette alone does not complete a screen. Maintain working selection, deletion, file recovery and explicit publication confirmation. Do not mark unsupported reference workflows complete merely because shared styles changed.

- For mobile UI work, treat `docs/design/stitch-export/` as the approved reference. Read `content_hub_design_system.md`, `interaction_specification.md`, and `user_flows.md` before changing those screens; keep `docs/design/STITCH_IMPLEMENTATION.md` current so later work resumes from an accurate checklist.
- Use the approved teal/emerald light and dark tokens, media-first hierarchy, floating four-destination dock (Home, Library, Publishing, Accounts), and a central Quick Actions bottom sheet. Keep Settings available from the top bar. Android Back from a root destination returns to Home.
- Only show Quick Actions whose workflows exist in this app. Do not create pretend downloader, package editor, AI, or processing actions to fill a reference layout. Record unsupported screens/interactions in the checklist and use the existing Import, Smart Inbox scan, Media Studio, and Publishing flows where they match.
- Home summaries must derive from the current local library, channel, and publishing task records; never display sample financial/content metrics. Keep recent items, status counts, and queue previews compact and tappable.
- Adapt exported HTML/CSS to native React Native components. Do not ship a WebView, remote fonts/assets, or a second application. If approved font files are absent, document the system-font fallback; do not fetch unapproved assets.
- Keep web and Windows UI out of scope for the current mobile-first phase. Do not create release builds or install artifacts. Record type/test results and clearly state when native emulator or rendered screenshot comparison was unavailable.

Keep parsing and media processing local. Preserve Unicode, line breaks and attribution. Do not guess ambiguous file pairs. Enforce archive limits and safe paths. Publication confirmation applies to one publishing task, never all channels. Do not automate logins or posting.

Run typecheck, meaningful shared tests and affected browser journeys after changes; build both platforms when shared code changes. Do not claim native device checks or release APK signing unless actually performed. Update progress with evidence and remaining requirements.

## V2 conventions
Read docs/UPGRADE_PLAN_V2.md, docs/IMPLEMENTATION_REPORT_V2.md and docs/VALIDATION_V2.md. Domain schemaVersion is 3 (P0 ordered assets and sources); V1/V2 migration must preserve data and future versions must fail closed. Do not change encryption envelope or storage identity casually. Do not run old workspace generator helpers against live source.

Keep actual browser screenshot and accessibility evidence for major UI changes. Native compilation is not device QA. Processing jobs must preserve originals, honor platform capability checks, enforce resource limits and clean temporary state. Do not claim TikTok labels can be removed. Review license/source obligations before distributing FFmpeg binaries externally. Production CSP is generated from exported scripts; deploy generated headers as well as assets.
