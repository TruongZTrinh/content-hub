# BackupRestore
Original: `reference/stitch-export/backup_restoration/code.html`
Native: `src/screens/BackupRestore.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| BackupRestore/header.1.1 | Back to Settings | SettingsManagement | press |
| BackupRestore/theme-toggle | Toggle color theme | Host operation / UI state | press |
| BackupRestore/main.1.3 | Create Backup Bundle | Host operation / UI state | press |
| BackupRestore/main.2.2.1.2 | Packages, Captions & Templates Metadata, bilingual copy & hashtag pools | Host operation / UI state | choice |
| BackupRestore/main.2.2.2.2 | Channels & Automation Rules Folder mappings & export presets | Host operation / UI state | choice |
| BackupRestore/main.2.2.3.2 | App Preferences & Theme Language, storage paths & lossless defaults | Host operation / UI state | choice |
| BackupRestore/main.4 | Restore from .chbackup File | Host operation / UI state | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `BackupRestore/header.1.2.1` | Backup & Restore |
| `BackupRestore/header.1.2.2` | LOCAL .CHBACKUP |
| `BackupRestore/main.1.1.1` | LAST LOCAL SNAPSHOT |
| `BackupRestore/main.1.1.2` | 2.4 MB |
| `BackupRestore/main.1.2.1` | Today · 09:15 AM |
| `BackupRestore/main.1.2.2` | 14 packages · 28 captions · 3 channels · 2 rules |
| `BackupRestore/main.1.3.2` | Create Backup Bundle |
| `BackupRestore/scope-heading` | Included in Backup |
| `BackupRestore/main.2.2.1.1.1` | Packages, Captions & Templates |
| `BackupRestore/main.2.2.1.1.2` | Metadata, bilingual copy & hashtag pools |
| `BackupRestore/main.2.2.2.1.1` | Channels & Automation Rules |
| `BackupRestore/main.2.2.2.1.2` | Folder mappings & export presets |
| `BackupRestore/main.2.2.3.1.1` | App Preferences & Theme |
| `BackupRestore/main.2.2.3.1.2` | Language, storage paths & lossless defaults |
| `BackupRestore/main.3.2` | Video/photo files stay in device storage and are not duplicated into backups. No TikTok passwords, cookies, or OTPs are ever stored or exported. |
| `BackupRestore/main.4.2` | Restore from .chbackup File |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `BackupRestore/main` | main |
| `BackupRestore/main.1` | section |
| `BackupRestore/main.1.1` | div |
| `BackupRestore/main.1.2` | div |
| `BackupRestore/main.1.3` | button |
| `BackupRestore/main.2` | section |
| `BackupRestore/main.2.2` | div |
| `BackupRestore/main.3` | div |
| `BackupRestore/main.3.1` | span |
| `BackupRestore/main.3.2` | p |
| `BackupRestore/main.4` | button |
| `BackupRestore/main.4.1` | span |
| `BackupRestore/main.4.2` | span |