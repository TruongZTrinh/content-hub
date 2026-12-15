# PrivacyPermissions
Original: `reference/stitch-export/privacy_android_permissions/code.html`
Native: `src/screens/PrivacyPermissions.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| PrivacyPermissions/header.1.1 | Back to Settings | SettingsManagement | press |
| PrivacyPermissions/theme-toggle | Toggle color theme | Host operation / UI state | press |
| PrivacyPermissions/main.2.2.1.2 | Granted | SourceFolders | press |
| PrivacyPermissions/main.2.2.3.2 | Enabled | Host operation / UI state | press |
| PrivacyPermissions/main.2.2.4.2 | Off | TikTokAccountSwitcher | press |
| PrivacyPermissions/open-revoke-dialog | Reset Folder Permissions | Host operation / UI state | press |
| PrivacyPermissions/revoke-scrim | Dismiss overlay | Host operation / UI state | press |
| PrivacyPermissions/cancel-revoke | Cancel | Host operation / UI state | press |
| PrivacyPermissions/confirm-revoke | Reset Access | Host operation / UI state | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `PrivacyPermissions/header.1.2.1` | Privacy & Permissions |
| `PrivacyPermissions/header.1.2.2` | ANDROID 14+ · LOCAL-FIRST |
| `PrivacyPermissions/main.1.2.1` | Local-First & Zero Credentials |
| `PrivacyPermissions/main.1.2.2` | Media processing runs on-device. Content Hub never requests or stores TikTok passwords, session cookies, or OTP codes. |
| `PrivacyPermissions/perm-heading` | Android Permissions |
| `PrivacyPermissions/main.2.2.1.1.1` | Storage Access Framework (SAF) |
| `PrivacyPermissions/main.2.2.1.1.2` | Scoped to 3 user-selected folders |
| `PrivacyPermissions/main.2.2.1.2.1` | Granted |
| `PrivacyPermissions/main.2.2.2.1.1` | Photos & Videos Picker |
| `PrivacyPermissions/main.2.2.2.1.2` | On-demand import & gallery export |
| `PrivacyPermissions/main.2.2.2.2` | Granted |
| `PrivacyPermissions/main.2.2.3.1.1` | Notifications |
| `PrivacyPermissions/main.2.2.3.1.2` | Export completion & planner reminders |
| `PrivacyPermissions/main.2.2.3.2.1` | Enabled |
| `PrivacyPermissions/main.2.2.4.1.1` | App Switcher Helper (Optional) |
| `PrivacyPermissions/main.2.2.4.1.2` | Manual Fallback active when disabled |
| `PrivacyPermissions/main.2.2.4.2.1` | Off |
| `PrivacyPermissions/main.3.1.2` | Reset Folder Permissions |
| `PrivacyPermissions/revoke-title` | Reset Scoped Folder Access? |
| `PrivacyPermissions/revoke-dialog.2.2` | Content Hub will stop scanning your 3 authorized folders until you grant access again. Your media files remain untouched. |
| `PrivacyPermissions/revoke-dialog.2.3.1.1` | Cancel |
| `PrivacyPermissions/revoke-dialog.2.3.2.1` | Reset Access |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `PrivacyPermissions/main` | main |
| `PrivacyPermissions/main.1` | section |
| `PrivacyPermissions/main.1.1` | span |
| `PrivacyPermissions/main.1.2` | div |
| `PrivacyPermissions/main.2` | section |
| `PrivacyPermissions/main.2.2` | div |
| `PrivacyPermissions/main.3` | section |