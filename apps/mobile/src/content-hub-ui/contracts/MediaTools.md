# MediaTools
Original: `reference/stitch-export/mediatools/code.html`
Native: `src/screens/MediaTools.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| MediaTools/header.1.1 | Back to Home | HomeWorkspace | press |
| MediaTools/theme-toggle | Toggle color theme | Host operation / UI state | press |
| MediaTools/main.1.2.3.2 | Cancel | Host operation / UI state | press |
| MediaTools/main.1.3.2 | Publish | ContentPackageEditor | press |
| MediaTools/main.2.2.1 | KEYFRAME Lossless Cut Trim without re-encoding | LosslessVideoEditor | press |
| MediaTools/main.2.2.2 | H.264/265 Video Re-export Resolution, FPS & bitrate | VideoReexport | press |
| MediaTools/main.2.2.3 | CONCAT Merge Videos Join matching clips | Host operation / UI state | press |
| MediaTools/main.2.2.4 | TARGET MB Compress Video Shrink file size fast | Host operation / UI state | press |
| MediaTools/main.2.2.5 | MP4/MKV Format Convert Remux MKV/MOV to MP4 | Host operation / UI state | press |
| MediaTools/main.2.2.6 | AAC/WAV Extract Audio Pull clean audio track | Host operation / UI state | press |
| MediaTools/main.2.2.7 | WEBP/JPG Image Optimizer Batch resize & convert | Host operation / UI state | press |
| MediaTools/main.2.2.8 | METADATA Media Inspector Bitrate, GOP & streams | Host operation / UI state | press |
| MediaTools/main.2.3 | Batch Processing Queue Apply preset to multiple clips or carousels | Host operation / UI state | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `MediaTools/header.1.2.1` | MediaTools |
| `MediaTools/header.1.2.2` | LOCAL ENGINE · ORIGINAL PRESERVED |
| `MediaTools/tasks-heading` | Active Tasks (2) |
| `MediaTools/main.1.2.1.1.2` | Re-export: Saigon_Night_Vlog_02.mp4 |
| `MediaTools/main.1.2.1.2` | 78% |
| `MediaTools/main.1.2.3.1` | 1080p60 · H.265 · Dest: Library |
| `MediaTools/main.1.2.3.2.1` | Cancel |
| `MediaTools/main.1.3.1.2.1` | Lossless Cut: Valorant_Clutch.mp4 |
| `MediaTools/main.1.3.1.2.2` | Saved to Library · 142 MB (No re-encode) |
| `MediaTools/main.1.3.2.1` | Publish |
| `MediaTools/toolkit-heading` | Video & Media Toolkit |
| `MediaTools/main.2.2.1.1.2` | KEYFRAME |
| `MediaTools/main.2.2.1.2.1` | Lossless Cut |
| `MediaTools/main.2.2.1.2.2` | Trim without re-encoding |
| `MediaTools/main.2.2.2.1.2` | H.264/265 |
| `MediaTools/main.2.2.2.2.1` | Video Re-export |
| `MediaTools/main.2.2.2.2.2` | Resolution, FPS & bitrate |
| `MediaTools/main.2.2.3.1.2` | CONCAT |
| `MediaTools/main.2.2.3.2.1` | Merge Videos |
| `MediaTools/main.2.2.3.2.2` | Join matching clips |
| `MediaTools/main.2.2.4.1.2` | TARGET MB |
| `MediaTools/main.2.2.4.2.1` | Compress Video |
| `MediaTools/main.2.2.4.2.2` | Shrink file size fast |
| `MediaTools/main.2.2.5.1.2` | MP4/MKV |
| `MediaTools/main.2.2.5.2.1` | Format Convert |
| `MediaTools/main.2.2.5.2.2` | Remux MKV/MOV to MP4 |
| `MediaTools/main.2.2.6.1.2` | AAC/WAV |
| `MediaTools/main.2.2.6.2.1` | Extract Audio |
| `MediaTools/main.2.2.6.2.2` | Pull clean audio track |
| `MediaTools/main.2.2.7.1.2` | WEBP/JPG |
| `MediaTools/main.2.2.7.2.1` | Image Optimizer |
| `MediaTools/main.2.2.7.2.2` | Batch resize & convert |
| `MediaTools/main.2.2.8.1.2` | METADATA |
| `MediaTools/main.2.2.8.2.1` | Media Inspector |
| `MediaTools/main.2.2.8.2.2` | Bitrate, GOP & streams |
| `MediaTools/main.2.3.1.2.1` | Batch Processing Queue |
| `MediaTools/main.2.3.1.2.2` | Apply preset to multiple clips or carousels |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `MediaTools/main` | main |
| `MediaTools/main.1` | section |
| `MediaTools/main.1.2` | div |
| `MediaTools/main.1.3` | div |
| `MediaTools/main.2` | section |
| `MediaTools/main.2.2` | div |
| `MediaTools/main.2.3` | button |