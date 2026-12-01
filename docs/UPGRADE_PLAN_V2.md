# V2 upgrade plan

## Audit and preservation
V1 already has working local storage, shared validation, imports, backups, English/Vietnamese preferences, web offline support and native adapters. Preserve these implementations and schemaVersion 1 compatibility. Additive fields receive schema defaults when old data opens. Do not reset databases or add a backend. Account Hub encryption, key access and cross-tab concurrency stay authoritative. Content Hub publishing remains manual and per destination.

## Design direction
A working media studio: plum navigation, large portrait-aware previews, a compact status strip, a library workbench, and a dedicated processing queue.

Compared alternatives: repeating the V1 three-column card dashboard retains too much vertical scanning; a single full-width table is efficient but poor for media and small screens. Choose a directory/list-first workbench for accounts and a visual grid/list workbench for content. Preserve Manrope locally to avoid network fonts; use a 12/14/16/20/28 type scale, 4/8 spacing, 8px controls, 12px groups, and semantic light/dark tokens. No dashboard hero, decorative charts or invented usage metrics. Product assets are original vectors; QA media and records are synthetic.

Desktop uses a stable navigation rail and search/action toolbar. Tablet reduces columns; phone uses a compact header, full-width search and safe-area-aware bottom navigation. Copy actions remain visible. Dialogs use focus containment, Escape, focus return and unsaved-change protection. Motion is reserved for feedback, with reduced-motion support. Target readable contrast, 44px touch controls, keyboard access and no horizontal overflow at 360px or 200% zoom.

## Implementation acceptance
1. Audit V1 and research requested reference projects and current processing adapters.
2. Establish reusable web/native tokens, deliberate navigation and representative main screen.
3. Add safe account organization, duplication, bulk actions and complete copying; improve subscriptions and review imports.
4. Add library organization, bulk actions, media inspection, cancellable import and component copy actions.
5. Implement shared media contracts/presets and a real local processing adapter with serial jobs, progress, cancellation and original preservation. Gate unavailable platform capabilities explicitly.
6. Refine every screen and state, responsive layouts, theme contrast and keyboard interactions using actual browser screenshots.
7. Run strict typechecks, domain tests, real browser workflows, production/offline builds; record exact results. Native compilation is separate from physical-device QA. Never claim device verification without a device.

## Release boundaries
Gmail discovery and sync are optional later phases; no OAuth credentials or cloud services are required. Physical Android testing, production signing and iOS compilation need the appropriate device/toolchain. Media adapters must expose truthful capability limits and retained attribution. Advanced processing should only be offered when implemented, never as placeholder buttons.

## Final disposition
The implemented changes and deliberate platform differences are recorded in IMPLEMENTATION_REPORT_V2.md. Phases 1–8 have implementation work and automated evidence; release phase 9 is gated by the physical-device/signing/license-distribution checks. Phase 10 sync/Gmail remains optional and disabled. The actual test/build receipt is VALIDATION_V2.md. No phase is marked fully released merely because code compiled.
