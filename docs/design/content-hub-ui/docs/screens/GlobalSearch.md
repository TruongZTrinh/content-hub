# GlobalSearch
Original: `reference/stitch-export/global_search/code.html`
Native: `src/screens/GlobalSearch.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| GlobalSearch/header.1.1 | Back to Home | HomeWorkspace | press |
| GlobalSearch/search-input | Search media, captions, packages, accounts, tools | Host operation / UI state | input |
| GlobalSearch/clear-search | Clear search | Host operation / UI state | press |
| GlobalSearch/theme-toggle | Toggle color theme | Host operation / UI state | press |
| GlobalSearch/header.2.1 | All (6) | Host operation / UI state | press |
| GlobalSearch/header.2.2 | Media | Host operation / UI state | press |
| GlobalSearch/header.2.3 | Packages | Host operation / UI state | press |
| GlobalSearch/header.2.4 | Captions | Host operation / UI state | press |
| GlobalSearch/header.2.5 | Tools | Host operation / UI state | press |
| GlobalSearch/main.1.1.2 | Clear history | Host operation / UI state | press |
| GlobalSearch/main.1.2.1 | Góc làm việc | Host operation / UI state | press |
| GlobalSearch/main.1.2.2 | H.265 preset | Host operation / UI state | press |
| GlobalSearch/main.1.2.3 | @tpt.gaming | Host operation / UI state | press |
| GlobalSearch/main.2.2.1 | Valorant_Clutch_Lotus.mp4 CUT 04:18 · 1080p60 · /Movies/Valorant | LosslessVideoEditor | press |
| GlobalSearch/main.2.2.2 | Lotus 1v4 Clutch Highlights READY Package · @tpt.gaming · Caption matched | ContentPackageEditor | press |
| GlobalSearch/main.3.2 | valorant_lotus_captions.docx DOCX “Pha clutch 1v4 Lotus cực gắt cùng Phantom #valorant #tptgaming…” | CaptionStudio | press |
| GlobalSearch/main.4.2.1 | @tpt.gaming Channel rules | ChannelManagement | press |
| GlobalSearch/main.4.2.2 | Lossless Cut Keyframe trim | MediaTools | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `GlobalSearch/search-input` | Valorant |
| `GlobalSearch/header.2.1.1` | All (6) |
| `GlobalSearch/header.2.2.1` | Media |
| `GlobalSearch/header.2.3.1` | Packages |
| `GlobalSearch/header.2.4.1` | Captions |
| `GlobalSearch/header.2.5.1` | Tools |
| `GlobalSearch/recent-heading` | Recent Queries |
| `GlobalSearch/main.1.1.2.1` | Clear history |
| `GlobalSearch/main.1.2.1.2` | Góc làm việc |
| `GlobalSearch/main.1.2.2.2` | H.265 preset |
| `GlobalSearch/main.1.2.3.2` | @tpt.gaming |
| `GlobalSearch/pkg-results-heading` | Media & Packages |
| `GlobalSearch/main.2.1.2` | 3 matches |
| `GlobalSearch/main.2.2.1.2.1.1` | Valorant_Clutch_Lotus.mp4 |
| `GlobalSearch/main.2.2.1.2.1.2` | CUT |
| `GlobalSearch/main.2.2.1.2.2` | 04:18 · 1080p60 · /Movies/Valorant |
| `GlobalSearch/main.2.2.2.2.1.1` | Lotus 1v4 Clutch Highlights |
| `GlobalSearch/main.2.2.2.2.1.2` | READY |
| `GlobalSearch/main.2.2.2.2.2` | Package · @tpt.gaming · Caption matched |
| `GlobalSearch/cap-results-heading` | Captions & Documents |
| `GlobalSearch/main.3.1.2` | 2 matches |
| `GlobalSearch/main.3.2.2.1.1` | valorant_lotus_captions.docx |
| `GlobalSearch/main.3.2.2.1.2` | DOCX |
| `GlobalSearch/main.3.2.2.2` | “Pha clutch 1v4 Lotus cực gắt cùng Phantom #valorant #tptgaming…” |
| `GlobalSearch/tools-results-heading` | Channels & Tools |
| `GlobalSearch/main.4.2.1.2.1` | @tpt.gaming |
| `GlobalSearch/main.4.2.1.2.2` | Channel rules |
| `GlobalSearch/main.4.2.2.2.1` | Lossless Cut |
| `GlobalSearch/main.4.2.2.2.2` | Keyframe trim |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `GlobalSearch/main` | main |
| `GlobalSearch/main.1` | section |
| `GlobalSearch/main.1.1` | div |
| `GlobalSearch/main.1.2` | div |
| `GlobalSearch/main.2` | section |
| `GlobalSearch/main.2.1` | div |
| `GlobalSearch/main.2.2` | div |
| `GlobalSearch/main.3` | section |
| `GlobalSearch/main.3.1` | div |
| `GlobalSearch/main.3.2` | a |
| `GlobalSearch/main.4` | section |
| `GlobalSearch/main.4.2` | div |