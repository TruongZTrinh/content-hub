# Implementation and release plan

## Current priority (2026-12-01)

Content Hub Android P0 comes first: Quick Publishing, automatic authorized-folder discovery, deterministic media/caption preparation and Smart Inbox. Advanced processing is preserved but is no longer the delivery driver. Do not initialize other ecosystem products or the unified platform before this workflow is usable. See [P0 delivery](P0_DELIVERY.md) for scope and [current validation](VALIDATION_P0.md) for actual evidence.

1. Establish independent monorepo, shared validated core and compatible Next/Expo versions.
2. Build design tokens and one representative directory/library before feature expansion.
3. Complete core create/edit/search and import workflows.
4. Implement platform storage/security and native adapters.
5. Add relationships/plans or channel publishing/tasks, schedules and reminders.
6. Test domain/security invariants, browser journeys, responsive themes and offline export.
7. Validate Android binaries and physical-device workflows before production data.
8. Finish complete English/Vietnamese strings, native theme preferences, shortcuts and accessibility/device QA; produce owner-signed release artifacts.
9. Consider optional sync/integration only with a separately approved requirement.

Do not mark release phases complete solely because TypeScript or a JavaScript export passes. See DEVELOPMENT_PROGRESS.md for current evidence and remaining release scope.


## V2 update (2026-12-01)

See [V2 implementation report](IMPLEMENTATION_REPORT_V2.md), [upgrade plan](UPGRADE_PLAN_V2.md), and [current validation](VALIDATION_V2.md). V2 retains local storage and app identities, migrates validated V1 payloads to schemaVersion 2, and adds the product-specific workbenches and workflows described in the report. Existing V1 evidence above is historical; do not confuse it with V2 release verification.
