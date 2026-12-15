# VideoReexport
Original: `reference/stitch-export/video_re_export/code.html`
Native: `src/screens/VideoReexport.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| VideoReexport/header.1.1 | Back to MediaTools | MediaTools | press |
| VideoReexport/theme-toggle | Toggle color theme | Host operation / UI state | press |
| VideoReexport/main.2.2.1 | Social 1080p 60fps · H.265 | Host operation / UI state | press |
| VideoReexport/main.2.2.2 | Compact 720p 30fps · H.264 | Host operation / UI state | press |
| VideoReexport/main.2.2.3 | Master High 4K · H.265 | Host operation / UI state | press |
| VideoReexport/footer.1 | Save to Library | ContentLibrary | press |
| VideoReexport/footer.2 | Prepare Package | ContentPackageEditor | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `VideoReexport/header.1.2.1` | Video Re-export |
| `VideoReexport/header.1.2.2` | ORIGINAL PRESERVED |
| `VideoReexport/main.1.2.1` | Saigon_Night_Vlog_02.mp4 |
| `VideoReexport/main.1.2.2` | Original: 4K30 · H.264 · 210 MB |
| `VideoReexport/main.1.2.3` | Source file remains untouched |
| `VideoReexport/preset-heading` | Quality Presets |
| `VideoReexport/main.2.2.1.1` | Social 1080p |
| `VideoReexport/main.2.2.1.2` | 60fps · H.265 |
| `VideoReexport/main.2.2.2.1` | Compact 720p |
| `VideoReexport/main.2.2.2.2` | 30fps · H.264 |
| `VideoReexport/main.2.2.3.1` | Master High |
| `VideoReexport/main.2.2.3.2` | 4K · H.265 |
| `VideoReexport/main.3.1.1` | Resolution |
| `VideoReexport/main.3.1.2` | 1080 × 1920 |
| `VideoReexport/main.3.2.1` | Frame Rate |
| `VideoReexport/main.3.2.2` | 60 FPS |
| `VideoReexport/main.3.3.1` | Video Codec |
| `VideoReexport/main.3.3.2` | H.265 (HEVC) |
| `VideoReexport/main.3.4.1` | Estimated Output Size |
| `VideoReexport/main.3.4.2` | ~68 MB (-67%) |
| `VideoReexport/main.4.1.1` | Encoding Progress |
| `VideoReexport/main.4.1.2` | 78% |
| `VideoReexport/main.4.3` | Destination: Content Library & Device Gallery |
| `VideoReexport/footer.1.2` | Save to Library |
| `VideoReexport/footer.2.2` | Prepare Package |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `VideoReexport/main` | main |
| `VideoReexport/main.1` | section |
| `VideoReexport/main.1.1` | img |
| `VideoReexport/main.1.2` | div |
| `VideoReexport/main.2` | section |
| `VideoReexport/main.2.2` | div |
| `VideoReexport/main.3` | section |
| `VideoReexport/main.3.1` | div |
| `VideoReexport/main.3.2` | div |
| `VideoReexport/main.3.3` | div |
| `VideoReexport/main.3.4` | div |
| `VideoReexport/main.4` | section |
| `VideoReexport/main.4.1` | div |
| `VideoReexport/main.4.2` | div |
| `VideoReexport/main.4.3` | span |