# ExportResult
Original: `reference/stitch-export/media_export_result/code.html`
Native: `src/screens/ExportResult.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| ExportResult/header.1.1 | Back to MediaTools | MediaTools | press |
| ExportResult/theme-toggle | Toggle color theme | Host operation / UI state | press |
| ExportResult/main.3.1 | Save to Library | ContentLibrary | press |
| ExportResult/main.3.2 | Save to Device | Host operation / UI state | press |
| ExportResult/main.3.3 | Open With | Host operation / UI state | press |
| ExportResult/main.3.4 | Share / File Hub | Host operation / UI state | press |
| ExportResult/footer.1 | Back to Editor | LosslessVideoEditor | press |
| ExportResult/footer.2 | Create Package | ContentPackageEditor | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `ExportResult/header.1.2.1` | Export Complete |
| `ExportResult/header.1.2.2` | ORIGINAL INPUT PRESERVED |
| `ExportResult/main.1.1.3` | NO RE-ENCODE |
| `ExportResult/main.1.1.4` | Valorant_Clutch_Cut.mp4 |
| `ExportResult/main.2.1.1` | Original File |
| `ExportResult/main.2.1.2` | 04:18 · 680 MB (Kept) |
| `ExportResult/main.2.2.1` | Processed Output |
| `ExportResult/main.2.2.2` | 02:44 · 1080p60 · 142 MB |
| `ExportResult/main.3.1.2` | Save to Library |
| `ExportResult/main.3.2.2` | Save to Device |
| `ExportResult/main.3.3.2` | Open With |
| `ExportResult/main.3.4.2` | Share / File Hub |
| `ExportResult/footer.1.2` | Back to Editor |
| `ExportResult/footer.2.2` | Create Package |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `ExportResult/main` | main |
| `ExportResult/main.1` | section |
| `ExportResult/main.1.1` | div |
| `ExportResult/main.2` | section |
| `ExportResult/main.2.1` | div |
| `ExportResult/main.2.2` | div |
| `ExportResult/main.3` | section |
| `ExportResult/main.3.1` | a |
| `ExportResult/main.3.2` | button |
| `ExportResult/main.3.3` | button |
| `ExportResult/main.3.4` | button |