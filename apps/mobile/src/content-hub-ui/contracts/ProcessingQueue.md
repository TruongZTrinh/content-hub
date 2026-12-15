# ProcessingQueue
Original: `reference/stitch-export/media_processing_queue/code.html`
Native: `src/screens/ProcessingQueue.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| ProcessingQueue/header.1.1 | Back to MediaTools | MediaTools | press |
| ProcessingQueue/header.2.1 | Clear Done | Host operation / UI state | press |
| ProcessingQueue/theme-toggle | Toggle color theme | Host operation / UI state | press |
| ProcessingQueue/main.1.3.1 | Cancel Task | Host operation / UI state | press |
| ProcessingQueue/main.3.2 | Result | ExportResult | press |
| ProcessingQueue/main.4.2 | Retry | Host operation / UI state | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `ProcessingQueue/header.1.2.1` | Processing Queue |
| `ProcessingQueue/header.1.2.2` | ACTIVE WHILE APP IS OPEN |
| `ProcessingQueue/header.2.1.1` | Clear Done |
| `ProcessingQueue/main.1.1.2.1.1` | Re-export: Saigon_Vlog.mp4 |
| `ProcessingQueue/main.1.1.2.1.2` | 78% |
| `ProcessingQueue/main.1.1.2.2` | Dest: Content Library · H.265 |
| `ProcessingQueue/main.1.3.1.1` | Cancel Task |
| `ProcessingQueue/main.2.1.2.1` | Compress: Lotus_Raw.mkv |
| `ProcessingQueue/main.2.1.2.2` | Waiting in queue · ~195 MB |
| `ProcessingQueue/main.2.2` | QUEUED |
| `ProcessingQueue/main.3.1.2.1` | Lossless Cut: Valorant_Clutch.mp4 |
| `ProcessingQueue/main.3.1.2.2` | Completed · Zero re-encode |
| `ProcessingQueue/main.3.2.1` | Result |
| `ProcessingQueue/main.4.1.2.1` | Merge: Reaction_Clips.mp4 |
| `ProcessingQueue/main.4.1.2.2` | Audio sample rate mismatch |
| `ProcessingQueue/main.4.2.1` | Retry |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `ProcessingQueue/main` | main |
| `ProcessingQueue/main.1` | article |
| `ProcessingQueue/main.1.1` | div |
| `ProcessingQueue/main.1.2` | div |
| `ProcessingQueue/main.1.3` | div |
| `ProcessingQueue/main.2` | article |
| `ProcessingQueue/main.2.1` | div |
| `ProcessingQueue/main.2.2` | span |
| `ProcessingQueue/main.3` | article |
| `ProcessingQueue/main.3.1` | div |
| `ProcessingQueue/main.3.2` | a |
| `ProcessingQueue/main.4` | article |
| `ProcessingQueue/main.4.1` | div |
| `ProcessingQueue/main.4.2` | button |