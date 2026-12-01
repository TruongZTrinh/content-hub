# Persistence schema 1

## Web

Database content-hub. Store state keyed by id holds the validated library aggregate: contents, channels, tasks and templates. Store assets holds id, binary Blob and original filename. Contents reference mediaAssetId and thumbnailId. Publishing tasks reference contentId and channelId.

## Native

Database content-hub.db contains state(id INTEGER PRIMARY KEY CHECK(id=1), payload TEXT NOT NULL), with PRAGMA user_version=1. Media assets are app-managed files, referenced by URI in payload; no base64 video fields.

## Integrity

Shared validators enforce supported schema version, field constraints, unique IDs and valid relationship references. Delete operations prune dependent references. Publishing timestamps and schedules are validated. A content record can have multiple channel tasks. Publishing one task must leave the others pending.

Future relational normalization should be introduced only with an actual query/performance requirement and a reversible migration. Do not create empty tables for hypothetical sync.


## V2 update (2026-12-01)

See [V2 implementation report](IMPLEMENTATION_REPORT_V2.md), [upgrade plan](UPGRADE_PLAN_V2.md), and [current validation](VALIDATION_V2.md). V2 retains local storage and app identities, migrates validated V1 payloads to schemaVersion 2, and adds the product-specific workbenches and workflows described in the report. Existing V1 evidence above is historical; do not confuse it with V2 release verification.
