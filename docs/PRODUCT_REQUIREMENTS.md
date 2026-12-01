# Product requirements

## Goal

Reduce repetitive work from prepared media/caption files to a manually published post.

## Core acceptance criteria

- Import MP4, DOCX, UTF-8 TXT, JPEG, PNG and ZIP in batches.
- Match normalized filenames; keep ambiguous and unmatched items unselected for review.
- Preserve caption Unicode, emoji, paragraph breaks, hashtags and attribution.
- Store media once with independent metadata and thumbnail references.
- Edit captions, preview media, organize channels and reuse templates.
- Maintain pending/scheduled/published/cancelled tasks independently per channel.
- Copy caption and share media through supported APIs; user checks the target account and posts manually.
- Require explicit confirmation before marking the selected task as published.
- Detect duplicates, relink missing media and clean unused managed files.

## Release requirements

Phone/tablet/desktop web QA, light/dark/system web appearance, native system appearance, keyboard and screen-reader checks, offline restart, reliable backups and migrations. English/Vietnamese UI strings are implemented on web/native; technical library diagnostics and OS-owned dialogs may retain their own language. Device-only behavior needs physical-device evidence.

## Explicitly optional

Cross-device sync, Account Hub integration, automatic AI captions and other automation are outside this release.

Original pasted plan is a reference. A compact core package replaces empty module packages; a versioned aggregate is stored transactionally rather than pre-creating unused relational tables.


## V2 update (2026-12-01)

See [V2 implementation report](IMPLEMENTATION_REPORT_V2.md), [upgrade plan](UPGRADE_PLAN_V2.md), and [current validation](VALIDATION_V2.md). V2 retains local storage and app identities, migrates validated V1 payloads to schemaVersion 2, and adds the product-specific workbenches and workflows described in the report. Existing V1 evidence above is historical; do not confuse it with V2 release verification.
