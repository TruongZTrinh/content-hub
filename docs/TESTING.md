# Validation

- pnpm.cmd typecheck checks core, web and native strict TypeScript.
- pnpm.cmd test runs shared domain and security tests using synthetic records.
- pnpm.cmd test:e2e uses Microsoft Edge locally and captures 360/768/1440 px screenshots in docs/screenshots.
- pnpm.cmd test:offline checks the built app with networking disabled.
- pnpm.cmd build exports Next.js with an offline service worker and an Android JavaScript bundle.
- pnpm.cmd --filter @content/mobile exec expo install --check verifies native package compatibility.
- pnpm.cmd audit --prod checks known advisories; it is not a complete security audit.

Core tests exercise normalized matching, ambiguous pairs, Unicode DOCX, traversal/entity/compression rejection, restored-reference validation and per-channel publication. Browser journey exercises channel creation, file/caption import, editing, explicit publication confirmation and responsive themes.

## Physical Android release checklist

Build a development client with pnpm.cmd android. Test a real device, native file picker and file persistence after restart. Share a real MP4 to the installed TikTok app, verify video playback and caption copying, test cancelled sharing, current-account warning, missing-file relink, folder permission changes and reminders.

Inspect large text scaling, TalkBack, contrast, keyboard avoidance, safe areas and empty/error states. A successful bundle export does not prove these checks. No device was connected at initial setup.


## V2 update (2026-12-01)

See [V2 implementation report](IMPLEMENTATION_REPORT_V2.md), [upgrade plan](UPGRADE_PLAN_V2.md), and [current validation](VALIDATION_V2.md). V2 retains local storage and app identities, migrates validated V1 payloads to schemaVersion 2, and adds the product-specific workbenches and workflows described in the report. Existing V1 evidence above is historical; do not confuse it with V2 release verification.
