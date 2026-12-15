# Native Stitch conversion evidence

Updated 2026-12-15. The exported HTML is the implementation contract. Browser adapters from earlier passes are historical and do not establish native visual acceptance.

## Resolved shared values

| HTML rule | Native value and entry point |
| --- | --- |
| `px-4`, `pt-2`, Home `gap-5`, Library `gap-4` | 16-point page gutters, 8-point top inset, 20/16-point section gaps |
| `h-14` header | 56-point `StitchTopBar` |
| `rounded-md`, `rounded-xl`, `rounded-full` | 16-point cards, 28-point dock, pill controls |
| `text-title-md` | Be Vietnam Pro 600, 15/20 |
| `text-title-sm` | Be Vietnam Pro 600, 13/18 |
| `text-body-sm`, `text-label-md` | Be Vietnam Pro 400 or 600, 12/16 with the declared tracking |
| `text-mono-sm` | JetBrains Mono 500, 11/14 |
| `h-32` Home hero, `h-28` Library preview | 128 and 112 points |
| `w-16 h-16` upcoming image | 64 points |
| `min-h-9` pill buttons | 36-point visible button with an expanded 48-point touch area |
| `h-11` search/Inbox, `min-h-8` categories | 44-point search/Inbox, 32-point categories with expanded touch areas |
| teal/emerald CSS gradients and image scrims | Native `experimental_backgroundImage` supported by the pinned React Native renderer, verified on the installed client |
| Material Symbols | Locally bundled reference icon font |
| Be Vietnam Pro and JetBrains Mono | Locally bundled TTF files and licenses, loaded before screen rendering |

The native code uses `src/stitch.tsx`, `src/creator-workspace-home.tsx`, `src/library-toolbar.tsx`, `src/library-content-card.tsx` and `src/bottom-nav.tsx`. The Home and Library hierarchies use the HTML section order rather than the former presentation components.

## Native capture method

- The installed SM-A715F development client is connected to Metro on port 8083. No application installation or release build is part of this pass.
- The development-only `/design-preview` route renders the actual Home components with in-memory domain fixtures. `?screen=library` renders the actual Library components. The route redirects to the real app outside development mode. It never writes fixtures into the library.
- Raw native capture is 1080 by 2400 pixels at 420 dpi. Comparison copies remove the system status/navigation areas and normalize to approximately 412 by 864 points. Raw images and hierarchy XML are retained in workspace `.local-build/stitch-native-comparison/`.
- Comparison fixtures use English and font scale 1. Production text continues to honor system font scaling. Both themes are captured. Android accessibility floating controls remain visible in the raw/native captures and can obscure small parts of the app.
- The Google-hosted reference image URLs redirected to account sign-in HTML. Identical, visibly labelled synthetic PNGs replace those images in both comparison captures. Fonts, iconography, CSS geometry and colors come from the supplied HTML. Original reference artwork is an asset blocker.
- Browser captures render a local copy of the actual exported HTML with its Tailwind configuration and bundled font files. Source HTML in `stitch-export/` is preserved.

## Screen acceptance matrix

| Screen | HTML reference | Implemented | Native screenshot inspected | Interaction evidence | Remaining differences |
| --- | --- | --- | --- | --- | --- |
| Shared shell | Shared headers and docks | Converted | Light/dark Home and Library | Native theme toggles | Filled-icon variants and device overlays require continued comparison |
| Home | `home_creator_workspace/code.html` | Converted supported sections | Yes, light/dark | Fixture controls and earlier navigation checks. Real Home startup recovered on device | No stored playhead/segments or editor mode, no Home background-job state, no downloader workflow. Existing Cut/Re-export/Import workflows fill available tool actions. Actual account records have no remote avatars |
| Library | `content_library/code.html` | Converted supported grid/list and toolbar | Yes, light/dark | Search/categories/selection remain connected, native interaction checks pending | FPS and RAW/Source metadata are absent from the domain. Status and quality labels use available data. Existing Details editor remains to be compared. Ad footer remains in the real screen and is excluded from synthetic ad requests |
| Publishing | `multi_account_publishing/code.html` | Existing workflow, conversion pending | Pending | Existing share and explicit per-task confirmation | Account verification and automatic switching are unavailable |
| Smart Inbox | `smart_inbox/code.html` | Existing source/review workflow, conversion pending | Pending | Existing local scan/import | Standalone conflict comparison/merge workflow absent |
| Content editor | `content_package_editor/code.html` | Existing Details editor, conversion pending | Pending | Existing editing/publishing controls | Separate package/timeline state absent |
| Media tools | `mediatools/code.html` | Existing Studio, conversion pending | Pending | Existing processing | Several reference tools have no implemented engines |
| Video editor | `lossless_video_editor/code.html` | Existing Studio trim controls, conversion pending | Pending | Existing trim/export | Multi-segment/keyframe timeline and distinct cut modes absent |
| Re-export | `video_re_export/code.html` | Existing Studio presets, conversion pending | Pending | Existing export/save | Independent screen and reference-specific options differ |
| Settings | `settings_management/code.html` | Existing settings, conversion pending | Pending | Existing preferences, sources and backups | Requires section-by-section comparison |
| Downloader | `media_downloader/code.html` | Unsupported | No | No downloader adapter | Requires a separate downloader workflow, not a placeholder UI |

Home has received two focused correction passes with native screenshots. Its remaining feature/asset gaps are explicit rather than accepted as pixel parity. Work continues with the next supported screen.

## Runtime regression

The device debugger reports `typeof Intl.RelativeTimeFormat === "undefined"` while `Intl.DateTimeFormat` is available. The previous Home formatter caused the reported `prototype` render failure. `home-time.ts` replaces it with a compact English/Vietnamese formatter. A regression test runs with RelativeTimeFormat absent. The app rendered successfully on the same installed Android client after this fix.

The AdMob plugin emits its missing-iOS-ID warning while evaluating configuration for this Android-only integration. iOS SDK autolinking remains disabled as recorded in `ADMOB_ANDROID.md`. The Android app ID and consent-gated banner setup are preserved.
