# Architecture

Current preview: web 0.3.2 / Android 0.3.1, domain schemaVersion 3. Validated V1/V2 migration retains data; future versions fail closed. Complete backups include referenced media with SHA-256 checks; browser writes and cleanup use atomic revision guards. Restored source folders require renewed OS grants. See [current preview](PREVIEW_2026-12-02.md) and versioned validation notes. Earlier foundation/V2 descriptions below are historical.

Web UI → shared validated models → IndexedDB state + Blob assets.

Native UI → shared validated models → SQLite state + managed media file URIs.

The products have separate directories, package namespaces, databases, Android packages, app schemes and backups. Neither reads the other product's storage. No remote service receives user content.

The core exports domain functions; adapters own clipboard, files, biometrics, video, reminders and sharing. Web is a static client application. There are no server actions or runtime API endpoints.

Storage schema 1 is a validated aggregate. Writes replace a complete aggregate transactionally. Web media blobs live outside metadata and import uses one IndexedDB transaction. Native copies selected media into managed storage once. Metadata commits precede cleanup; failed import removes staged files.

The service worker caches only built app assets. It does not cache account records or imported media. HTTPS/localhost is required. Changing a database schema requires a versioned migration and backup/restore regression tests. The foundation release described in this section used schema 1.

Web and native are local independent instances; transferring metadata or backups is explicit. Native file references need relinking on another device.

## V2 update (2026-12-01)

See [V2 implementation report](IMPLEMENTATION_REPORT_V2.md), [upgrade plan](UPGRADE_PLAN_V2.md), and [current validation](VALIDATION_V2.md). V2 retains local storage and app identities, migrates validated V1 payloads to schemaVersion 2, and adds the product-specific workbenches and workflows described in the report. Existing V1 evidence above is historical; do not confuse it with V2 release verification.
