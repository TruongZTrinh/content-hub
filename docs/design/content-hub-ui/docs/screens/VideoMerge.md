# VideoMerge
Original: `reference/stitch-export/video_merge/code.html`
Native: `src/screens/VideoMerge.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| VideoMerge/header.1.1 | Back to MediaTools | MediaTools | press |
| VideoMerge/theme-toggle | Toggle color theme | Host operation / UI state | press |
| VideoMerge/main.2.1.2 | + Add Clip | Host operation / UI state | press |
| VideoMerge/footer.1 | Merge 3 Clips (Re-encode) | ExportResult | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `VideoMerge/header.1.2.1` | Video Merge |
| `VideoMerge/header.1.2.2` | 3 CLIPS · 03:42 TOTAL |
| `VideoMerge/main.1.2.1` | Re-encoding Required for Clip #3 |
| `VideoMerge/main.1.2.2` | Clips 1 & 2 are 1080p60 H.265. Clip 3 is 30fps H.264, so lossless stream concat is unavailable unless Clip 3 is removed. |
| `VideoMerge/clips-heading` | Clip Order (Drag to reorder) |
| `VideoMerge/main.2.1.2.1` | + Add Clip |
| `VideoMerge/main.2.2.3.1` | 1. Lotus_Round1.mp4 |
| `VideoMerge/main.2.2.3.2` | 01:12 · 1080p60 · H.265 |
| `VideoMerge/main.2.3.3.1` | 2. Lotus_Clutch_End.mp4 |
| `VideoMerge/main.2.3.3.2` | 01:32 · 1080p60 · H.265 |
| `VideoMerge/main.2.4.3.1` | 3. Outro_Reaction.mp4 |
| `VideoMerge/main.2.4.3.2` | 00:58 · 1080p30 · H.264 |
| `VideoMerge/main.3.1.1` | Output Container & Mode |
| `VideoMerge/main.3.1.2` | MP4 · Re-encode 1080p60 |
| `VideoMerge/main.3.2` | MP4 |
| `VideoMerge/footer.1.2` | Merge 3 Clips (Re-encode) |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `VideoMerge/main` | main |
| `VideoMerge/main.1` | section |
| `VideoMerge/main.1.1` | span |
| `VideoMerge/main.1.2` | div |
| `VideoMerge/main.2` | section |
| `VideoMerge/main.2.1` | div |
| `VideoMerge/main.2.2` | article |
| `VideoMerge/main.2.3` | article |
| `VideoMerge/main.2.4` | article |
| `VideoMerge/main.3` | section |
| `VideoMerge/main.3.1` | div |
| `VideoMerge/main.3.2` | span |