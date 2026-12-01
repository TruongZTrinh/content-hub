# Content Hub real-use backlog

Baseline: P0 preview 0.3.0, schema V3, 2026-12-01. Keep APK, source, storage/app identities, migrations, docs and existing evidence intact. No application changes or rebuild are part of the ecosystem continuation milestone.

## Validation queue

- Redmi: clean launch and existing-library upgrade; permission persistence after resume/restart and revocation recovery.
- TikTok: single photo, ordered carousel and video sharing; selected account verification; cancelled share sheet must not confirm publication.
- Native: actual screenshots, TalkBack, large text and performance with a real library.
- Usability: caption integrity, channel classification corrections, missing-caption review and daily workflow feedback.

## Bugs

No new observed owner bug reported in this continuation. Pending validation is not a confirmed defect. P0 data loss/security/publishing blockers interrupt ecosystem development. Capture version/device, steps, expected/actual result, severity and sanitized evidence before selecting a fix and a new patch version.

## Features / improvements

Delivered web-only 0.3.1: per-photo carousel replacement, staged previews, atomic blob/state Save and discard preservation. See VALIDATION_WEB_0.3.1.md. Historical P0 preview and Android 0.3.0 remain available. Managed orphan-blob cleanup remains future work.

Track web per-photo relinking, batch channel assignment, repost/history expansion, classification refinements and safe-area guidance separately from P0 bugs. Background closed-app scans and desktop native watching remain future adapters. See P0_DELIVERY.md for implemented platform boundaries.

Do not silently replace/rebuild the installed baseline. No public release without owner approval.
