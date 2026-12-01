# Technology decisions

- Strict TypeScript, pnpm 10.23 workspaces, Turborepo.
- Web: Next.js 16 static export, React 19, Dexie IndexedDB, Lucide, Radix dialog, self-hosted Manrope and semantic CSS tokens.
- Native: Expo SDK 55 compatible dependency set, React Native 0.83.10, Expo Router, native platform APIs, SQLite.
- Shared: Zod 4.6.7, JSZip, fast-xml-parser 5.12.1.
- Verification: Vitest domain/security tests and Playwright real-browser journeys.

Versions are intentionally compatible with the existing workspace ecosystem, rather than chasing a newer Expo major. Locks are independent. Security overrides patch Zod, decode-uri-component and the Expo CLI glob dependency without changing unrelated repositories. Re-run Expo install --check after native dependency changes.

NativeWind, Zustand, React Hook Form, Drizzle, chart packages and a backend are omitted because the current flows do not require them. Semantic CSS and small native primitives supply the same design roles without extra frameworks.

Official architecture references: [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports), [Expo SQLite / SQLCipher](https://docs.expo.dev/versions/latest/sdk/sqlite/).


## V2 update (2026-12-01)

See [V2 implementation report](IMPLEMENTATION_REPORT_V2.md), [upgrade plan](UPGRADE_PLAN_V2.md), and [current validation](VALIDATION_V2.md). V2 retains local storage and app identities, migrates validated V1 payloads to schemaVersion 2, and adds the product-specific workbenches and workflows described in the report. Existing V1 evidence above is historical; do not confuse it with V2 release verification.
