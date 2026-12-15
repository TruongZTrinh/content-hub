# SmartInbox
Original: `reference/stitch-export/smart_inbox/code.html`
Native: `src/screens/SmartInbox.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| SmartInbox/scan-btn | Scan | Host operation / UI state | press |
| SmartInbox/theme-toggle | Toggle color theme | Host operation / UI state | press |
| SmartInbox/main.1.1.2 | Filter media, .docx, @channel... | Host operation / UI state | input |
| SmartInbox/main.1.2 | Watched folders | SettingsManagement | press |
| SmartInbox/main.2.1 | All (13) | Host operation / UI state | press |
| SmartInbox/main.2.2 | Ready (6) | Host operation / UI state | press |
| SmartInbox/main.2.3 | No Caption (3) | Host operation / UI state | press |
| SmartInbox/main.2.4 | Duplicates (2) | Host operation / UI state | press |
| SmartInbox/main.3.1.2.1.1 | Select | Host operation / UI state | choice |
| SmartInbox/main.3.1.2.2.1 | Cut | LosslessVideoEditor | press |
| SmartInbox/main.3.1.2.2.2 | Prepare | ContentPackageEditor | press |
| SmartInbox/main.3.2.2.1.1 | Select | Host operation / UI state | choice |
| SmartInbox/main.3.2.2.2 | Prepare | ContentPackageEditor | press |
| SmartInbox/main.3.3.2.1 | Add Caption | ContentPackageEditor | press |
| SmartInbox/main.3.4.2 | Resolve | Host operation / UI state | press |
| SmartInbox/nav.1 | Home | HomeWorkspace | press |
| SmartInbox/nav.2 | Library | ContentLibrary | press |
| SmartInbox/nav.3.1 | Create Content Package | ContentPackageEditor | press |
| SmartInbox/nav.4 | Publishing | MultiAccountPublishing | press |
| SmartInbox/nav.5 | Accounts | AccountsManager | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `SmartInbox/header.1.2.1` | Smart Inbox |
| `SmartInbox/header.1.2.2` | AUTO-MATCH · 13 DETECTED |
| `SmartInbox/header.2.1.2` | Scan |
| `SmartInbox/main.1.1.2` |  |
| `SmartInbox/main.2.1.1` | All (13) |
| `SmartInbox/main.2.2.1` | Ready (6) |
| `SmartInbox/main.2.3.1` | No Caption (3) |
| `SmartInbox/main.2.4.1` | Duplicates (2) |
| `SmartInbox/main.3.1.1.1.2` | 04:18 |
| `SmartInbox/main.3.1.1.2.1.1` | Valorant_Clutch_Lotus.mp4 |
| `SmartInbox/main.3.1.1.2.1.2` | Ready |
| `SmartInbox/main.3.1.1.2.2.2` | Matched: clutch_lotus_vn.md |
| `SmartInbox/main.3.1.1.2.3` | Suggested: @tpt.gaming · H.265 |
| `SmartInbox/main.3.1.2.1.2` | Select |
| `SmartInbox/main.3.1.2.2.1.1` | Cut |
| `SmartInbox/main.3.1.2.2.2.1` | Prepare |
| `SmartInbox/main.3.2.1.1.2` | 1/4 |
| `SmartInbox/main.3.2.1.2.1.1` | Desk_Setup_Carousel (4) |
| `SmartInbox/main.3.2.1.2.1.2` | Ready |
| `SmartInbox/main.3.2.1.2.2.2` | Extracted: setup_notes.docx |
| `SmartInbox/main.3.2.1.2.3` | Suggested: @tpt.tech (IG Carousel) |
| `SmartInbox/main.3.2.2.1.2` | Select |
| `SmartInbox/main.3.2.2.2.1` | Prepare |
| `SmartInbox/main.3.3.1.1.2` | 00:58 |
| `SmartInbox/main.3.3.1.2.1.1` | Saigon_Night_Vlog_02.mp4 |
| `SmartInbox/main.3.3.1.2.1.2` | No Caption |
| `SmartInbox/main.3.3.1.2.2.2` | No matching .txt / .docx found |
| `SmartInbox/main.3.3.2.1.1` | Add Caption |
| `SmartInbox/main.3.4.1.2.1` | Camera_Gear_Review (2) |
| `SmartInbox/main.3.4.1.2.2` | Duplicate in /Download & /DCIM |
| `SmartInbox/main.3.4.2.1` | Resolve |
| `SmartInbox/nav.1.2` | Home |
| `SmartInbox/nav.2.2` | Library |
| `SmartInbox/nav.4.2` | Publishing |
| `SmartInbox/nav.5.2` | Accounts |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `SmartInbox/main` | main |
| `SmartInbox/main.1` | div |
| `SmartInbox/main.1.1` | div |
| `SmartInbox/main.1.2` | a |
| `SmartInbox/main.2` | div |
| `SmartInbox/main.2.1` | button |
| `SmartInbox/main.2.2` | button |
| `SmartInbox/main.2.3` | button |
| `SmartInbox/main.2.4` | button |
| `SmartInbox/main.3` | div |
| `SmartInbox/main.3.1` | article |
| `SmartInbox/main.3.2` | article |
| `SmartInbox/main.3.3` | article |
| `SmartInbox/main.3.4` | article |