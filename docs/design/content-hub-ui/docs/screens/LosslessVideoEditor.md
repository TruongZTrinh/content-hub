# LosslessVideoEditor
Original: `reference/stitch-export/lossless_video_editor/code.html`
Native: `src/screens/LosslessVideoEditor.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| LosslessVideoEditor/header.1.1 | Back to MediaTools | MediaTools | press |
| LosslessVideoEditor/header.2.1 | Re-export | VideoReexport | press |
| LosslessVideoEditor/theme-toggle | Toggle color theme | Host operation / UI state | press |
| LosslessVideoEditor/play-toggle | Play or pause preview | Host operation / UI state | press |
| LosslessVideoEditor/open-fullscreen | Full-screen preview | Host operation / UI state | press |
| LosslessVideoEditor/main.2.1.1 | Lossless | Host operation / UI state | press |
| LosslessVideoEditor/main.2.1.2 | Smart Cut | Host operation / UI state | press |
| LosslessVideoEditor/main.2.1.3 | Precise | Host operation / UI state | press |
| LosslessVideoEditor/main.3.1.1.1 | Undo | Host operation / UI state | press |
| LosslessVideoEditor/main.3.1.1.2 | Redo | Host operation / UI state | press |
| LosslessVideoEditor/zoom-btn | Cycle timeline zoom | Host operation / UI state | press |
| LosslessVideoEditor/snap-toggle | Snap | Host operation / UI state | press |
| LosslessVideoEditor/main.3.1.2.2 | Previous keyframe | Host operation / UI state | press |
| LosslessVideoEditor/main.3.1.2.3 | Next keyframe | Host operation / UI state | press |
| LosslessVideoEditor/edit-in-btn | In (Edit) 00:18.00 | Host operation / UI state | press |
| LosslessVideoEditor/edit-out-btn | Out (Edit) 02:04.12 | Host operation / UI state | press |
| LosslessVideoEditor/main.3.5.1 | Split | Host operation / UI state | press |
| LosslessVideoEditor/main.3.5.2 | Keep/Cut | Host operation / UI state | press |
| LosslessVideoEditor/main.3.5.3 | Delete | Host operation / UI state | press |
| LosslessVideoEditor/footer.1 | Save Draft | ContentLibrary | press |
| LosslessVideoEditor/open-export-sheet | Export Cut | Host operation / UI state | press |
| LosslessVideoEditor/timestamp-sheet.1 | Dismiss overlay | Host operation / UI state | press |
| LosslessVideoEditor/timestamp-sheet.2.2.2 | close | Host operation / UI state | press |
| LosslessVideoEditor/timestamp-sheet.2.3.1 | -100ms | Host operation / UI state | press |
| LosslessVideoEditor/timestamp-sheet.2.3.3 | +100ms | Host operation / UI state | press |
| LosslessVideoEditor/timestamp-sheet.2.4 | Apply Timestamp | Host operation / UI state | press |
| LosslessVideoEditor/export-sheet.1 | Dismiss overlay | Host operation / UI state | press |
| LosslessVideoEditor/export-sheet.2.2.2 | close | Host operation / UI state | press |
| LosslessVideoEditor/export-sheet.2.5.1 | Export File | ExportResult | press |
| LosslessVideoEditor/export-sheet.2.5.2 | Export & Package | ContentPackageEditor | press |
| LosslessVideoEditor/fullscreen-modal.1.2 | Exit full-screen | Host operation / UI state | press |
| LosslessVideoEditor/fullscreen-modal.3.1 | play_arrow | Host operation / UI state | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `LosslessVideoEditor/header.1.2.1` | Valorant_Clutch_Lotus.mp4 |
| `LosslessVideoEditor/header.1.2.2` | 1080p60 · H.265 · 680 MB |
| `LosslessVideoEditor/header.2.1.2` | Re-export |
| `LosslessVideoEditor/playhead-readout` | 01:42.08 / 04:18.00 |
| `LosslessVideoEditor/main.2.1.1.1` | Lossless |
| `LosslessVideoEditor/main.2.1.2.1` | Smart Cut |
| `LosslessVideoEditor/main.2.1.3.1` | Precise |
| `LosslessVideoEditor/encode-text` | Stream copy when keyframes align |
| `LosslessVideoEditor/encode-badge` | KEYFRAME |
| `LosslessVideoEditor/zoom-label` | 2x |
| `LosslessVideoEditor/main.3.1.2.1.2` | Snap |
| `LosslessVideoEditor/main.3.2.1` | 00:00 |
| `LosslessVideoEditor/main.3.2.2` | ◆ 01:00 |
| `LosslessVideoEditor/main.3.2.3` | ◆ 02:00 |
| `LosslessVideoEditor/main.3.2.4` | ◆ 03:00 |
| `LosslessVideoEditor/main.3.2.5` | 04:18 |
| `LosslessVideoEditor/main.3.3.1.6` | S1 · KEEP |
| `LosslessVideoEditor/main.3.3.2.1` | CUT |
| `LosslessVideoEditor/main.3.3.3.3` | S2 · KEEP |
| `LosslessVideoEditor/main.3.4.1.1` | In (Edit) |
| `LosslessVideoEditor/main.3.4.1.2` | 00:18.00 |
| `LosslessVideoEditor/main.3.4.2.1` | Out (Edit) |
| `LosslessVideoEditor/main.3.4.2.2` | 02:04.12 |
| `LosslessVideoEditor/main.3.5.1.2` | Split |
| `LosslessVideoEditor/main.3.5.2.2` | Keep/Cut |
| `LosslessVideoEditor/main.3.5.3.2` | Delete |
| `LosslessVideoEditor/main.4.1.1` | 2 Kept Segments · 02:44 selected |
| `LosslessVideoEditor/main.4.1.2` | Original file preserved · Non-destructive |
| `LosslessVideoEditor/main.4.2` | MP4 |
| `LosslessVideoEditor/footer.1.2` | Save Draft |
| `LosslessVideoEditor/footer.2.2` | Export Cut |
| `LosslessVideoEditor/ts-title` | Edit Segment Timestamp |
| `LosslessVideoEditor/timestamp-sheet.2.3.1.1` | -100ms |
| `LosslessVideoEditor/timestamp-sheet.2.3.2` | 00:18.00 |
| `LosslessVideoEditor/timestamp-sheet.2.3.3.1` | +100ms |
| `LosslessVideoEditor/timestamp-sheet.2.4.1` | Apply Timestamp |
| `LosslessVideoEditor/exp-title` | Export Configuration |
| `LosslessVideoEditor/export-sheet.2.3.2` | Stream copy avoids re-encoding only when segments align with keyframes and streams match. Speed and final file size depend on device hardware and source bitrate. |
| `LosslessVideoEditor/export-sheet.2.4.1` | Destination |
| `LosslessVideoEditor/export-sheet.2.4.2` | /Movies/ContentHub/Cuts |
| `LosslessVideoEditor/export-sheet.2.5.1.1` | Export File |
| `LosslessVideoEditor/export-sheet.2.5.2.1` | Export & Package |
| `LosslessVideoEditor/fullscreen-modal.1.1` | Valorant_Clutch_Lotus.mp4 · 01:42.08 |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `LosslessVideoEditor/main` | main |
| `LosslessVideoEditor/main.1` | section |
| `LosslessVideoEditor/main.1.1` | div |
| `LosslessVideoEditor/main.2` | section |
| `LosslessVideoEditor/main.2.1` | div |
| `LosslessVideoEditor/main.3` | section |
| `LosslessVideoEditor/main.3.1` | div |
| `LosslessVideoEditor/main.3.2` | div |
| `LosslessVideoEditor/main.3.3` | div |
| `LosslessVideoEditor/main.3.4` | div |
| `LosslessVideoEditor/main.3.5` | div |
| `LosslessVideoEditor/main.4` | section |
| `LosslessVideoEditor/main.4.1` | div |
| `LosslessVideoEditor/main.4.2` | span |