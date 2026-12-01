# Content Hub P0 delivery

Priority: Android Smart Inbox and manual photo, carousel and video publishing, before advanced media processing or other ecosystem products.

## Audit

The existing V2 has local persistence, bounded DOCX/TXT/ZIP parsing, exact filename matching, single-media imports, channel tasks, caption copying and manual publication confirmation. Missing P0 capabilities include persistent folder discovery, incoming shares, ordered carousels and configurable classification. Existing V2 validation links point to a missing VALIDATION_V2.md; historical claims are not current evidence.

## Design decision

Preserve the plum workbench, local Manrope on web and native system text, semantic theme tokens and existing navigation. Make the library an action-oriented Smart Inbox. A dashboard would add navigation before publishing; use existing media rows with explicit readiness filters and a source/refresh panel instead. Keep import review available for ambiguous pairs. Put folder mapping and scan status beside import controls. Use ordered image previews and accessible move buttons instead of a gesture-only carousel editor. All content remains local; synthetic media is used for verification.

## Acceptance

- Preserve existing V1/V2 libraries, captions, managed media and publication history.
- Deterministic path-aware grouping; numbered image sequences; no guessing between multiple captions or videos.
- Local structured captions, source/license retention, conservative configurable channel suggestions with reasons.
- Persistent authorized Android sources; launch/resume/manual scans with metadata indexing and recovery from permission failures.
- Android incoming and outgoing multiple-file shares with temporary content URI grants.
- Review, copy, share, then explicit per-channel publication confirmation.
- Run shared tests, strict typechecks, browser journeys and web/native builds. Distinguish compilation from physical-device verification.

## Platform boundaries

Android SAF sources are user-authorized document trees, not unrestricted Downloads access. Scans run while open or on resume; closed-app real-time detection is not promised. Browser imports remain supported. Desktop OS-level watching, background Android work and MediaStore library discovery are separate adapters. No automatic posting or account switching.

## Implemented in 0.3.0

- Schema V3 with validated V1/V2 migration, ordered assets, caption originals, source index, configurable folder/keyword rules and per-task prepared text. Storage names and app identity are retained; older clients reject V3.
- Shared `smart-inbox.ts` performs path-aware grouping, Unicode filename normalization, image sequence ordering, caption metadata extraction, conservative channel classification and file-signature checks. Explicit user/source choices outrank suggestions; language by itself never assigns a channel.
- Shared `discovery-engine.ts` handles metadata indexing, cached document extraction, delayed captions, changed-file preparation, duplicate hashes, managed-copy rollback and preservation of manual edits, published records and moved source photos. Platform file operations are injected through a typed adapter.
- Android `ContentInboxModule.kt` implements persistent read access to selected SAF trees, recursive bounded enumeration, bounded staging, single/multiple incoming shares, Android 13+ MediaStore Photo Picker (document-picker fallback on older Android), and outgoing single/multiple shares through a private FileProvider with temporary read grants. The config plugin retains this behavior across prebuilds.
- Native Smart Inbox connects/maps/disconnects sources and scans on startup, foreground resume and request. Source errors remain visible. The main library filters missing captions, unclassified and published content. Source management is collapsible so detected content remains accessible. File and folder import remain available.
- Web/native imports retain ordered carousels. Native supports per-photo replacement, removal, ordering and full-size preview. Web supports ordered previews, removal and full-size links. Both prepare all media for sharing; browser fallback downloads an ordered ZIP for carousels. Originals are preserved. Processing outputs clear inherited carousel/source identity.
- Sharing prepares content; it never confirms publication. Queue sharing snapshots publishing text for that destination, and manual confirmation preserves that text. Reconfirming an already published or missing task is rejected. Existing channel tasks/history remain separate.
- Responsive filter wrapping, non-duplicated carousel previews, native 48dp controls, disabled accessibility state and additional Vietnamese labels. Actual browser screenshots and automated accessibility checks are recorded separately.

## Remaining boundaries

- Physical Redmi/TikTok single-photo, carousel and video sharing, cancelled share sheets, account verification, native rendered UI, TalkBack and large-text QA require a connected device. No device-specific success or productivity speedup is claimed.
- Android sources scan on launch/resume/manual request. There is no background worker or desktop native watcher. The browser retains explicit file/directory import instead of persistent automatic directory access. MediaStore is accessed through the system media picker, not unrestricted library enumeration.
- Recent files (under two seconds old), empty files and temporary downloads wait for a later scan. Providers that omit modification timestamps cannot expose same-size edits reliably through metadata alone. Use explicit import or reconnect a source when a provider cannot report changes.
- Automatic source enumeration supports media and DOCX/TXT/Markdown; ZIP extraction is available through reviewed manual import. Automatic source videos retain a placeholder if no thumbnail has been generated. Parsing and language recognition are deterministic heuristics and require human review.
- Source ambiguity and duplicate notices are shown in source management; they are not separate saved duplicate-content cards. Existing manual file import resolves ambiguous pairs. Filename matching is deterministic; custom regular-expression naming rules and learned classification rules are not implemented.
- Native per-photo replacement is implemented; web relinking currently replaces a package with one file. Reposting/history expansion, channel-specific automatic templates, batch channel assignment and estimated platform safe-area overlays remain further P0 refinements.
- A build with the repository's development signing key is a local preview, not an owner-signed store release. External FFmpeg distribution still requires the existing license review. No public publication was performed.

## Engineering references

Android permission and tree-access behavior follows [Android shared-document storage guidance](https://developer.android.com/training/data-storage/shared/documents-files). Persistent URI access can be lost when documents move or permissions are revoked; the app retains imported copies and surfaces source errors. Original media is never renamed, moved or deleted by discovery.
