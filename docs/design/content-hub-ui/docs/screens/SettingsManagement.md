# SettingsManagement
Original: `reference/stitch-export/settings_management/code.html`
Native: `src/screens/SettingsManagement.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| SettingsManagement/theme-toggle | Toggle color theme | Host operation / UI state | press |
| SettingsManagement/main.1.2.1 | Watched Folders 3 folders active | SourceFolders | press |
| SettingsManagement/main.1.2.2 | Channel Classification Rules Auto-route gameplay & tech clips | ChannelManagement | press |
| SettingsManagement/main.1.2.3 | Automation Rules When → If → Then on-demand flows | AutomationBuilder | press |
| SettingsManagement/main.1.2.4 | Publishing Templates 4 bilingual presets | CaptionStudio | press |
| SettingsManagement/open-storage-sheet | Storage & Export Destinations 4.8 GB cached · /Movies/ContentHub | Host operation / UI state | press |
| SettingsManagement/open-prefs-sheet | Processing Preferences Prefer lossless · Preserve originals | Host operation / UI state | press |
| SettingsManagement/main.2.2.3 | Backup & Restoration Export rules, templates & queues | BackupRestore | press |
| SettingsManagement/open-appearance-sheet | Appearance System / Light / Dark | Host operation / UI state | press |
| SettingsManagement/open-lang-sheet | Language EN / Tiếng Việt | Host operation / UI state | press |
| SettingsManagement/main.3.2.3 | Privacy & Android Permissions Storage access granted · Local-first | PrivacyPermissions | press |
| SettingsManagement/nav.1 | Home | HomeWorkspace | press |
| SettingsManagement/nav.2 | Library | ContentLibrary | press |
| SettingsManagement/nav.3.1 | Open Quick Actions | Host operation / UI state | press |
| SettingsManagement/nav.4 | Publishing | MultiAccountPublishing | press |
| SettingsManagement/nav.5 | Accounts | AccountsManager | press |
| SettingsManagement/storage-sheet.1 | Dismiss overlay | Host operation / UI state | press |
| SettingsManagement/storage-sheet.2.3.2 | Change | Host operation / UI state | press |
| SettingsManagement/storage-sheet.2.4 | Clear Temp Cache (4.8 GB) | Host operation / UI state | press |
| SettingsManagement/prefs-sheet.1 | Dismiss overlay | Host operation / UI state | press |
| SettingsManagement/prefs-sheet.2.3.2 | Prefer Lossless when compatible | Host operation / UI state | choice |
| SettingsManagement/prefs-sheet.2.4.2 | Preserve original source files | Host operation / UI state | choice |
| SettingsManagement/prefs-sheet.2.5 | Save Preferences | Host operation / UI state | press |
| SettingsManagement/appearance-sheet.1 | Dismiss overlay | Host operation / UI state | press |
| SettingsManagement/appearance-sheet.2.3.1 | System | Host operation / UI state | press |
| SettingsManagement/appearance-sheet.2.3.2 | Light | Host operation / UI state | press |
| SettingsManagement/appearance-sheet.2.3.3 | Dark | Host operation / UI state | press |
| SettingsManagement/appearance-sheet.2.4.1 | English | Host operation / UI state | press |
| SettingsManagement/appearance-sheet.2.4.2 | Tiếng Việt | Host operation / UI state | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `SettingsManagement/header.1.2.1` | Settings & Accounts |
| `SettingsManagement/header.1.2.2` | TPT WORKSPACE |
| `SettingsManagement/auto-heading` | Automation & Sources |
| `SettingsManagement/main.1.2.1.1.2.1` | Watched Folders |
| `SettingsManagement/main.1.2.1.1.2.2` | 3 folders active |
| `SettingsManagement/main.1.2.2.1.2.1` | Channel Classification Rules |
| `SettingsManagement/main.1.2.2.1.2.2` | Auto-route gameplay & tech clips |
| `SettingsManagement/main.1.2.3.1.2.1` | Automation Rules |
| `SettingsManagement/main.1.2.3.1.2.2` | When → If → Then on-demand flows |
| `SettingsManagement/main.1.2.4.1.2.1` | Publishing Templates |
| `SettingsManagement/main.1.2.4.1.2.2` | 4 bilingual presets |
| `SettingsManagement/proc-heading` | Media Storage & Processing |
| `SettingsManagement/main.2.2.1.1.2.1` | Storage & Export Destinations |
| `SettingsManagement/main.2.2.1.1.2.2` | 4.8 GB cached · /Movies/ContentHub |
| `SettingsManagement/main.2.2.2.1.2.1` | Processing Preferences |
| `SettingsManagement/main.2.2.2.1.2.2` | Prefer lossless · Preserve originals |
| `SettingsManagement/main.2.2.3.1.2.1` | Backup & Restoration |
| `SettingsManagement/main.2.2.3.1.2.2` | Export rules, templates & queues |
| `SettingsManagement/app-heading` | Appearance & Privacy |
| `SettingsManagement/main.3.2.1.1.2` | Appearance |
| `SettingsManagement/main.3.2.1.2` | System / Light / Dark |
| `SettingsManagement/main.3.2.2.1.2` | Language |
| `SettingsManagement/main.3.2.2.2` | EN / Tiếng Việt |
| `SettingsManagement/main.3.2.3.1.2.1` | Privacy & Android Permissions |
| `SettingsManagement/main.3.2.3.1.2.2` | Storage access granted · Local-first |
| `SettingsManagement/nav.1.2` | Home |
| `SettingsManagement/nav.2.2` | Library |
| `SettingsManagement/nav.4.2` | Publishing |
| `SettingsManagement/nav.5.2` | Accounts |
| `SettingsManagement/st-title` | Storage & Export Destinations |
| `SettingsManagement/storage-sheet.2.3.1.1` | Export Folder |
| `SettingsManagement/storage-sheet.2.3.1.2` | /Movies/ContentHub |
| `SettingsManagement/storage-sheet.2.3.2.1` | Change |
| `SettingsManagement/storage-sheet.2.4.1` | Clear Temp Cache (4.8 GB) |
| `SettingsManagement/pr-title` | Processing Preferences |
| `SettingsManagement/prefs-sheet.2.3.1` | Prefer Lossless when compatible |
| `SettingsManagement/prefs-sheet.2.4.1` | Preserve original source files |
| `SettingsManagement/prefs-sheet.2.5.1` | Save Preferences |
| `SettingsManagement/ap-title` | Appearance & Language |
| `SettingsManagement/appearance-sheet.2.3.1.1` | System |
| `SettingsManagement/appearance-sheet.2.3.2.1` | Light |
| `SettingsManagement/appearance-sheet.2.3.3.1` | Dark |
| `SettingsManagement/appearance-sheet.2.4.1.1` | English |
| `SettingsManagement/appearance-sheet.2.4.2.1` | Tiếng Việt |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `SettingsManagement/main` | main |
| `SettingsManagement/main.1` | section |
| `SettingsManagement/main.1.2` | div |
| `SettingsManagement/main.2` | section |
| `SettingsManagement/main.2.2` | div |
| `SettingsManagement/main.3` | section |
| `SettingsManagement/main.3.2` | div |