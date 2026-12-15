# CaptionStudio
Original: `reference/stitch-export/caption_studio/code.html`
Native: `src/screens/CaptionStudio.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| CaptionStudio/header.1.1 | Back to Package Editor | ContentPackageEditor | press |
| CaptionStudio/header.2.1 | Undo | Host operation / UI state | press |
| CaptionStudio/header.2.2 | Redo | Host operation / UI state | press |
| CaptionStudio/theme-toggle | Toggle color theme | Host operation / UI state | press |
| CaptionStudio/main.1.1.1 | Tiếng Việt | Host operation / UI state | press |
| CaptionStudio/main.1.1.2 | English | Host operation / UI state | press |
| CaptionStudio/main.1.2 | Import DOCX/MD | Host operation / UI state | press |
| CaptionStudio/main.2.1.1 | Find & Replace | Host operation / UI state | press |
| CaptionStudio/main.2.1.2 | Clean Spaces | Host operation / UI state | press |
| CaptionStudio/main.2.1.3 | Line Breaks | Host operation / UI state | press |
| CaptionStudio/main.2.2 | Caption text | Host operation / UI state | input |
| CaptionStudio/main.3.2.1 | + Gaming VN Set (8) | Host operation / UI state | press |
| CaptionStudio/main.3.2.2 | + Attribution Footer | Host operation / UI state | press |
| CaptionStudio/footer.1 | Copy Text | Host operation / UI state | press |
| CaptionStudio/footer.2 | Apply to Package | ContentPackageEditor | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `CaptionStudio/header.1.2.1` | Caption Studio |
| `CaptionStudio/header.1.2.2` | LOCAL TEXT TOOLS · EN & VI |
| `CaptionStudio/main.1.1.1.1` | Tiếng Việt |
| `CaptionStudio/main.1.1.2.1` | English |
| `CaptionStudio/main.1.2.2` | Import DOCX/MD |
| `CaptionStudio/main.2.1.1.2` | Find & Replace |
| `CaptionStudio/main.2.1.2.2` | Clean Spaces |
| `CaptionStudio/main.2.1.3.2` | Line Breaks |
| `CaptionStudio/main.2.2` | Pha xử lý 1v4 nghẹt thở tại Lotus — giữ nguyên 60fps không re-encode bằng Content Hub.  Xem full cấu hình phím & màn hình ở bio nhé anh em! |
| `CaptionStudio/main.2.3.1` | 138 chars |
| `CaptionStudio/main.2.3.2.1` | TikTok OK (2200) |
| `CaptionStudio/main.2.3.2.2` | YT Title >100 |
| `CaptionStudio/extract-heading` | Extracted & Saved Collections |
| `CaptionStudio/main.3.1.2` | clutch_lotus_vn.md |
| `CaptionStudio/main.3.2.1.1` | + Gaming VN Set (8) |
| `CaptionStudio/main.3.2.2.1` | + Attribution Footer |
| `CaptionStudio/main.4.1.1` | Optional AI Text Assist |
| `CaptionStudio/main.4.1.2` | External AI rewrite & translation not configured. Local tools remain 100% active. |
| `CaptionStudio/main.4.2` | OFF |
| `CaptionStudio/footer.1.2` | Copy Text |
| `CaptionStudio/footer.2.2` | Apply to Package |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `CaptionStudio/main` | main |
| `CaptionStudio/main.1` | div |
| `CaptionStudio/main.1.1` | div |
| `CaptionStudio/main.1.2` | button |
| `CaptionStudio/main.2` | section |
| `CaptionStudio/main.2.1` | div |
| `CaptionStudio/main.2.2` | textarea |
| `CaptionStudio/main.2.3` | div |
| `CaptionStudio/main.3` | section |
| `CaptionStudio/main.3.1` | div |
| `CaptionStudio/main.3.2` | div |
| `CaptionStudio/main.4` | section |
| `CaptionStudio/main.4.1` | div |
| `CaptionStudio/main.4.2` | span |