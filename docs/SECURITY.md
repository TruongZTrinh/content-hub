# Security and privacy

File parsing happens locally. DOCX is treated as ZIP/XML text; no HTML is injected into the UI. External XML entities/DOCTYPE are rejected. Unsafe archive paths, excessive entry count, declared size, compression ratio and extraction size are rejected. The XML parser is security-patched.

Content and captions are not encrypted by this app; native storage uses OS application sandboxing and SQLite, browser storage uses IndexedDB. Exported metadata includes captions and local file references. File sharing is an explicit user action; supported native sharing grants access through platform APIs.

No social login, session-cookie collection, account switching, accessibility tapping or automatic posting. Publication confirmation changes only the selected publishing task.

Both products use independent storage and contain synthetic test data only. No tracking, AI API or background cloud uploads. Serve production web exports over HTTPS with the supplied \_headers equivalent on your host. Static hosts must actually apply the CSP and other headers; Next.js export cannot set server headers itself. CSP currently allows inline Next.js bootstrap scripts; stronger hash-based policy can be added as a deployment hardening task.

Keep original media and encrypted account backups outside app storage. Browser quota/eviction and uninstall can remove local data. Security/permission checks must fail visibly instead of reporting success.


## V2 update (2026-12-01)

See [V2 implementation report](IMPLEMENTATION_REPORT_V2.md), [upgrade plan](UPGRADE_PLAN_V2.md), and [current validation](VALIDATION_V2.md). V2 retains local storage and app identities, migrates validated V1 payloads to schemaVersion 2, and adds the product-specific workbenches and workflows described in the report. Existing V1 evidence above is historical; do not confuse it with V2 release verification.
