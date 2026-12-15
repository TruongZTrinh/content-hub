# CompressConvert
Original: `reference/stitch-export/video_compression_conversion/code.html`
Native: `src/screens/CompressConvert.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| CompressConvert/header.1.1 | Back to MediaTools | MediaTools | press |
| CompressConvert/theme-toggle | Toggle color theme | Host operation / UI state | press |
| CompressConvert/main.2.2.1 | < 50 MB | Host operation / UI state | press |
| CompressConvert/main.2.2.2 | ~200 MB | Host operation / UI state | press |
| CompressConvert/main.2.2.3 | Custom | Host operation / UI state | press |
| CompressConvert/footer.1 | Start Compression | ProcessingQueue | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `CompressConvert/header.1.2.1` | Compress & Convert |
| `CompressConvert/header.1.2.2` | BITRATE & CONTAINER |
| `CompressConvert/main.1.1.1` | Original (MKV) |
| `CompressConvert/main.1.1.2` | 680 MB |
| `CompressConvert/main.1.1.3` | 18.4 Mbps · H.264 |
| `CompressConvert/main.1.2.1` | Target (MP4) |
| `CompressConvert/main.1.2.2` | ~195 MB |
| `CompressConvert/main.1.2.3` | 5.2 Mbps · H.265 |
| `CompressConvert/target-heading` | Target File Size |
| `CompressConvert/main.2.2.1.1` | < 50 MB |
| `CompressConvert/main.2.2.2.1` | ~200 MB |
| `CompressConvert/main.2.2.3.1` | Custom |
| `CompressConvert/main.3.1.1` | Output Format |
| `CompressConvert/main.3.1.2` | MP4 (H.265) |
| `CompressConvert/main.3.2.1` | Resolution |
| `CompressConvert/main.3.2.2` | 1920 × 1080 |
| `CompressConvert/main.3.3.1` | Audio Stream |
| `CompressConvert/main.3.3.2` | AAC 192 kbps |
| `CompressConvert/footer.1.2` | Start Compression |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `CompressConvert/main` | main |
| `CompressConvert/main.1` | section |
| `CompressConvert/main.1.1` | div |
| `CompressConvert/main.1.2` | div |
| `CompressConvert/main.2` | section |
| `CompressConvert/main.2.2` | div |
| `CompressConvert/main.3` | section |
| `CompressConvert/main.3.1` | div |
| `CompressConvert/main.3.2` | div |
| `CompressConvert/main.3.3` | div |