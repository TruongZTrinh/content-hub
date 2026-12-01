# Content Hub contributor guidance

Work only in this product unless the user asks otherwise. Preserve separate storage and app identities. Read docs/IMPLEMENTATION_PLAN.md and docs/DEVELOPMENT_PROGRESS.md before extending scope.

Use strict TypeScript and the pinned pnpm workspace. Keep shared domain validation in packages/core and platform APIs in adapters. Add packages only for implemented features. There is no backend.

Prioritize the primary directory/library, quick actions, responsive layouts, keyboard access, readable contrast, reduced motion and useful empty/error states. Follow docs/DESIGN_SYSTEM.md. Never substitute decorative mockups for working controls.

Keep parsing and media processing local. Preserve Unicode, line breaks and attribution. Do not guess ambiguous file pairs. Enforce archive limits and safe paths. Publication confirmation applies to one publishing task, never all channels. Do not automate logins or posting.

Run typecheck, meaningful shared tests and affected browser journeys after changes; build both platforms when shared code changes. Do not claim native device checks or release APK signing unless actually performed. Update progress with evidence and remaining requirements.

## V2 conventions
Read docs/UPGRADE_PLAN_V2.md, docs/IMPLEMENTATION_REPORT_V2.md and docs/VALIDATION_V2.md. Domain schemaVersion is 3 (P0 ordered assets and sources); V1/V2 migration must preserve data and future versions must fail closed. Do not change encryption envelope or storage identity casually. Do not run old workspace generator helpers against live source.

Keep actual browser screenshot and accessibility evidence for major UI changes. Native compilation is not device QA. Processing jobs must preserve originals, honor platform capability checks, enforce resource limits and clean temporary state. Do not claim TikTok labels can be removed. Review license/source obligations before distributing FFmpeg binaries externally. Production CSP is generated from exported scripts; deploy generated headers as well as assets.
