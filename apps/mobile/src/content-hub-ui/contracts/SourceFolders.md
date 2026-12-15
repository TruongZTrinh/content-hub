# SourceFolders
Original: `reference/stitch-export/source_folder_management/code.html`
Native: `src/screens/SourceFolders.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| SourceFolders/header.1.1 | Back to Smart Inbox | SmartInbox | press |
| SourceFolders/rescan-all-btn | Rescan | Host operation / UI state | press |
| SourceFolders/theme-toggle | Toggle color theme | Host operation / UI state | press |
| SourceFolders/main.2.2.1.2 | Folder options | Host operation / UI state | press |
| SourceFolders/main.2.3.1.2 | Folder options | Host operation / UI state | press |
| SourceFolders/main.2.4.3.1 | Remove Access | Host operation / UI state | press |
| SourceFolders/main.2.4.3.2 | Re-authorize | Host operation / UI state | press |
| SourceFolders/footer.1 | Add Authorized Folder | Host operation / UI state | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `SourceFolders/header.1.2.1` | Source Folders |
| `SourceFolders/header.1.2.2` | ANDROID SAF · ON-DEMAND SCAN |
| `SourceFolders/header.2.1.2` | Rescan |
| `SourceFolders/main.1.1.2.1` | 3 Active · 1 Needs Permission |
| `SourceFolders/main.1.1.2.2` | Last manual scan: Today 19:14 |
| `SourceFolders/main.1.2` | 13 FILES |
| `SourceFolders/folders-heading` | Configured Watched Folders |
| `SourceFolders/main.2.2.1.1.1.1` | Gaming Raw & Captions |
| `SourceFolders/main.2.2.1.1.1.2` | Gaming |
| `SourceFolders/main.2.2.1.1.2` | /Movies/ContentHub/Gaming |
| `SourceFolders/main.2.2.2.1` | Rule: Filename + .md/.docx · Recursive ON |
| `SourceFolders/main.2.2.2.2` | 6 items |
| `SourceFolders/main.2.3.1.1.1.1` | Tech Studio Imports |
| `SourceFolders/main.2.3.1.1.1.2` | Technology |
| `SourceFolders/main.2.3.1.1.2` | /Documents/ContentHub/Tech |
| `SourceFolders/main.2.3.2.1` | Rule: Folder grouping · Recursive ON |
| `SourceFolders/main.2.3.2.2` | 5 items |
| `SourceFolders/main.2.4.1.1.1.1` | SD Card Raw Exports |
| `SourceFolders/main.2.4.1.1.1.2` | Revoked |
| `SourceFolders/main.2.4.1.1.2` | /SDCard/Exports |
| `SourceFolders/main.2.4.2` | Android folder access was revoked or drive is unavailable. Original files are untouched. |
| `SourceFolders/main.2.4.3.1.1` | Remove Access |
| `SourceFolders/main.2.4.3.2.1` | Re-authorize |
| `SourceFolders/main.3` | Removing a watched folder only stops Content Hub from scanning it. Original media and caption files on your device are never deleted. |
| `SourceFolders/footer.1.2` | Add Authorized Folder |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `SourceFolders/main` | main |
| `SourceFolders/main.1` | section |
| `SourceFolders/main.1.1` | div |
| `SourceFolders/main.1.2` | span |
| `SourceFolders/main.2` | section |
| `SourceFolders/main.2.2` | article |
| `SourceFolders/main.2.3` | article |
| `SourceFolders/main.2.4` | article |
| `SourceFolders/main.3` | p |