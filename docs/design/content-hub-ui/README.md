# Content Hub — Stitch → React Native UI handoff

**Status:** Generated native presentation scaffold with all 27 exported HTML screens translated into explicit React Native TSX. Static source verification passed. This is not a complete application, a release build, or evidence of device-level visual fidelity.

## Start here (for Phuc / Codex)

1. Extract this ZIP inside the existing Content Hub repository, e.g. `docs/design/content-hub-ui/`. Do not overwrite the production app with this directory.
2. Read `CODEX_INTEGRATION_PROMPT.md` and the existing repo's `AGENTS.md`. Point Codex at this directory.
3. Mount `ContentHubDesignPreview` in a development-only route using the existing React Native/Expo app. See `examples/PreviewRoute.tsx`. No new application/project is necessary.
4. Confirm Home, navigation and theme on the actual Android emulator/device first. Then integrate screen-by-screen using the source TSX, screen-local contracts and real application data. Remove the development-only route from production.

## What is included

- `src/screens/`: 27 explicit TSX screen components. HTML component trees, local style IDs, labels, icons and original route suggestions are retained. No HTML renderer or WebView.
- `src/styles.generated.ts`: 594 precompiled light/dark style variants. No runtime Tailwind dependency or CSS CDN.
- `src/primitives.tsx`: shared native View, Text, Pressable, TextInput, image fallback, grid, screen frame, fixed-footer equivalent, Modal and other UI primitives.
- `src/QuickActionsSheet.tsx`: reusable exported quick-actions sheet. Seven actions from the interaction contract (one additional tile reused from the existing pattern).
- `src/index.tsx`: `ContentHubScreen` for host integration; `ContentHubDesignPreview` for reference-only browsing.
- `src/types.ts`: host adapter, screen props, intent and node binding contracts.
- `docs/screens/`: one short screen-specific integration contract per screen, with stable action IDs, text IDs and section anchors. Use these instead of re-reading all HTML in every Codex session.
- `docs/action-map.json`, `docs/node-bindings.json`, `docs/image-references.json`: source mapping, including all 368 controls, 2,124 nodes and 48 image references. `static-label-candidates.json` is only a heuristic list for review, never an approved allowlist.
- `reference/stitch-export/`: unchanged original export, including all HTML and four Markdown specifications. `reference/` also exposes the original Markdown files directly.
- `examples/`: optional Expo MaterialIcons/LinearGradient and safe-area adapter examples. Only use dependencies already installed or explicitly approved.
- `tools/translate.py`: reproducible conversion generator (Python 3 + BeautifulSoup). Usage: `python tools/translate.py reference/stitch-export .`. Regeneration replaces generated TSX/style files, not the runtime. Screen-local docs were generated in the preparation turn and may require refresh after further redesigns.
- `tools/verify.cjs`: static validation. Run `node tools/verify.cjs` with TypeScript installed or available globally. See `docs/verification.json`.

## Integration contract

Use `mode="reference"` only for design preview, never as a production fallback. Reference mode displays Stitch's sample text and local UI navigation/state. It does not operate FFmpeg, scan folders, download, publish, perform account switches or manipulate real files.

Connected mode displays no default sample **text or input values** unless the host explicitly approves particular static text IDs. Existing image URLs are not automatically fetched. A connected screen starts with no enabled domain actions. Supply `enabledActions`, `onIntent`, `bindings` and a reviewed `staticTextIds` set. `NodeBinding.render` allows an entire sample list, card, or media player to be replaced by a real native component; prefer this for collections, timeline, processing queue and account list. Do not individually wire every sample row.

Example structure (replace sample variable names with actual repo selectors and callbacks):

```tsx
import { ContentHubScreen, type Intent, type NodeBinding } from './src';

// Example using exact IDs from docs/screens/HomeWorkspace.md:
const bindings: Record<string, NodeBinding> = {
  'HomeWorkspace/main.2.2.1.1.2': { text: String(readyCount) },
  'HomeWorkspace/main.4': { render: () => <RealPublishingQueue /> },
};

<ContentHubScreen
  screen="HomeWorkspace"
  theme={theme}
  mode="connected"
  staticTextIds={approvedLabelIds}
  bindings={bindings}
  enabledActions={supportedActionIds}
  onIntent={(intent: Intent) => handleExistingAppIntent(intent)}
  overlayId={overlayId}
  onOverlayChange={setOverlayId}
  insets={insets}
  adapters={nativeAdapters}
/>
```

The example is an integration pattern, not an actual adapter for your repository; `readyCount`, `RealPublishingQueue`, etc. must come from the current app. For shared Quick Actions set `overlayId="QuickActions"`; other overlays use `ScreenId/html-id` (e.g. `LosslessVideoEditor/export-sheet`). Intent IDs remain stable regardless of label changes. The host owns selected tabs, filtering, validation, clipboard, real navigation, task state, processing, permissions and persistence. For connected controls without a binding or handler, leave them disabled or hide them with a binding. Use localization through host labels/values instead of hardcoding sample strings. The preview is not evidence of complete interaction implementation.

## Known limitations / decisions

- Original archive contains HTML + Markdown only, not a React Native repo or local fonts/photographs. No existing package.json, AGENTS.md, storage contracts, route definitions or native runtime were available. Adapter integration is necessary.
- 48 referenced images are remote URLs; the package intentionally uses neutral placeholders until the host supplies local/authorized images. No runtime CDN requests. Font adapters default to system sans-serif/monospace; install/bundle licensed Be Vietnam Pro and JetBrains Mono in the host as appropriate. Icon glyph and flat-color gradient fallbacks require the optional adapters for stronger visual fidelity.
- Translation is a deterministic native layout scaffold, not a pixel-perfect DOM rendering. CSS grid is native row grouping; fixed bottom elements become native footer/dock; shadow, font scaling, CSS gradient, absolute overlay and sizing details may differ. Review actual screenshots at 360–412dp and adapt touch targets, keyboard insets, responsive clipping, contrast and accessibility. Source contains both explicit dark accents and paired theme utilities; verify both themes.
- Reference UI interactions cover routing, overlays, common controls, local fields and selected state. Not all prototype JS, native gestures, drag/reorder, video playback, keyframe calculations, actual OCR/FFmpeg or asynchronous workflows are implemented. Do not confuse a static example with working media operations. Build those into the host. Real collections need virtualization and real empty/error states.
- The interaction document says 26 screens; feature matrix says 27. The actual archive has 27 `code.html` files and all 27 are translated. Some referenced destination names are logical, not actual exported filenames; registry maps them to the actual archive folders. The source Quick Actions markup has six entries while its spec calls for seven; the additional “More MediaTools” tile uses the established layout. Root Accounts navigation follows the feature matrix (Accounts Manager, not Settings).
- No device, emulator, Expo build, release APK/AAB, native full typecheck or screenshot comparison was run here. Static checks only. Do not describe as production-ready.
