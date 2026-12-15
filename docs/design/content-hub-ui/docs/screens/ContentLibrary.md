# ContentLibrary
Original: `reference/stitch-export/content_library/code.html`
Native: `src/screens/ContentLibrary.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| ContentLibrary/view-toggle | Switch grid or list view | Host operation / UI state | press |
| ContentLibrary/theme-toggle | Toggle color theme | Host operation / UI state | press |
| ContentLibrary/main.1.1.2 | Search clips, carousels, @channel... | Host operation / UI state | input |
| ContentLibrary/main.1.2 | Inbox (13) | SmartInbox | press |
| ContentLibrary/main.2.1 | All Media | Host operation / UI state | press |
| ContentLibrary/main.2.2 | Videos | Host operation / UI state | press |
| ContentLibrary/main.2.3 | Carousels | Host operation / UI state | press |
| ContentLibrary/main.2.4 | Prepared | Host operation / UI state | press |
| ContentLibrary/main.3.1.1 | 02:44 1080p60 | Host operation / UI state | press |
| ContentLibrary/main.3.2.1 | 4 slides | Host operation / UI state | press |
| ContentLibrary/main.3.3.1 | 00:58 | Host operation / UI state | press |
| ContentLibrary/main.3.4.1 | RAW · 4K | Host operation / UI state | press |
| ContentLibrary/nav.1 | Home | HomeWorkspace | press |
| ContentLibrary/nav.2 | Library | ContentLibrary | press |
| ContentLibrary/nav.3.1 | Open Quick Actions | Host operation / UI state | press |
| ContentLibrary/nav.4 | Publishing | MultiAccountPublishing | press |
| ContentLibrary/nav.5 | Accounts | AccountsManager | press |
| ContentLibrary/detail-scrim | Dismiss overlay | Host operation / UI state | press |
| ContentLibrary/close-detail | Close details | Host operation / UI state | press |
| ContentLibrary/detail-sheet.2.4.1 | Cut | LosslessVideoEditor | press |
| ContentLibrary/detail-sheet.2.4.2 | Re-export | VideoReexport | press |
| ContentLibrary/detail-sheet.2.4.3 | Package | ContentPackageEditor | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `ContentLibrary/header.1.2.1` | Content Library |
| `ContentLibrary/header.1.2.2` | 48 ASSETS · 12 PACKAGES |
| `ContentLibrary/main.1.1.2` |  |
| `ContentLibrary/main.1.2.2` | Inbox (13) |
| `ContentLibrary/main.2.1.1` | All Media |
| `ContentLibrary/main.2.2.1` | Videos |
| `ContentLibrary/main.2.3.1` | Carousels |
| `ContentLibrary/main.2.4.1` | Prepared |
| `ContentLibrary/main.3.1.1.3` | 02:44 |
| `ContentLibrary/main.3.1.1.4` | 1080p60 |
| `ContentLibrary/main.3.1.2.1` | Valorant_Clutch_Cut.mp4 |
| `ContentLibrary/main.3.1.2.2.1` | @tpt.gaming |
| `ContentLibrary/main.3.1.2.2.2` | Prepared |
| `ContentLibrary/main.3.2.1.3` | 4 slides |
| `ContentLibrary/main.3.2.2.1` | Góc làm việc TPT 2026 |
| `ContentLibrary/main.3.2.2.2.1` | @tpt.tech |
| `ContentLibrary/main.3.2.2.2.2` | Ready |
| `ContentLibrary/main.3.3.1.3` | 00:58 |
| `ContentLibrary/main.3.3.2.1` | Saigon_Night_Vlog.mp4 |
| `ContentLibrary/main.3.3.2.2.1` | @tpt.vlog |
| `ContentLibrary/main.3.3.2.2.2` | Draft |
| `ContentLibrary/main.3.4.1.3` | RAW · 4K |
| `ContentLibrary/main.3.4.2.1` | Sony_ZV_Mic_Test.jpg |
| `ContentLibrary/main.3.4.2.2.1` | @tpt.tech |
| `ContentLibrary/main.3.4.2.2.2` | Source |
| `ContentLibrary/nav.1.2` | Home |
| `ContentLibrary/nav.2.2` | Library |
| `ContentLibrary/nav.4.2` | Publishing |
| `ContentLibrary/nav.5.2` | Accounts |
| `ContentLibrary/detail-title` | Valorant_Clutch_Cut.mp4 |
| `ContentLibrary/detail-sheet.2.3.1.1` | Codec & Stream |
| `ContentLibrary/detail-sheet.2.3.1.2` | H.265 · 1080p60 · 142 MB |
| `ContentLibrary/detail-sheet.2.3.2.1` | Attribution |
| `ContentLibrary/detail-sheet.2.3.2.2` | @tpt.gaming (Original) |
| `ContentLibrary/detail-sheet.2.4.1.2` | Cut |
| `ContentLibrary/detail-sheet.2.4.2.2` | Re-export |
| `ContentLibrary/detail-sheet.2.4.3.2` | Package |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `ContentLibrary/main` | main |
| `ContentLibrary/main.1` | div |
| `ContentLibrary/main.1.1` | div |
| `ContentLibrary/main.1.2` | a |
| `ContentLibrary/main.2` | div |
| `ContentLibrary/main.2.1` | button |
| `ContentLibrary/main.2.2` | button |
| `ContentLibrary/main.2.3` | button |
| `ContentLibrary/main.2.4` | button |
| `ContentLibrary/main.3.1` | article |
| `ContentLibrary/main.3.2` | article |
| `ContentLibrary/main.3.3` | article |
| `ContentLibrary/main.3.4` | article |