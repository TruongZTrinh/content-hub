# ChannelManagement
Original: `reference/stitch-export/channel_management/code.html`
Native: `src/screens/ChannelManagement.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| ChannelManagement/header.1.1 | Back to Settings | SettingsManagement | press |
| ChannelManagement/open-new-channel | New | Host operation / UI state | press |
| ChannelManagement/theme-toggle | Toggle color theme | Host operation / UI state | press |
| ChannelManagement/main.1.1.2 | Edit TPT Gaming channel | Host operation / UI state | press |
| ChannelManagement/main.2.1.2 | Edit TPT Tech channel | Host operation / UI state | press |
| ChannelManagement/main.3 | Channel Routing & Automation Configure on-demand classification rules | AutomationBuilder | press |
| ChannelManagement/channel-scrim | Dismiss overlay | Host operation / UI state | press |
| ChannelManagement/close-channel-sheet | Close channel sheet | Host operation / UI state | press |
| ChannelManagement/channel-sheet.2.3.2 |  | Host operation / UI state | input |
| ChannelManagement/channel-sheet.2.4.2 |  | Host operation / UI state | input |
| ChannelManagement/cancel-channel-sheet | Cancel | Host operation / UI state | press |
| ChannelManagement/save-channel-sheet | Save Channel | Host operation / UI state | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `ChannelManagement/header.1.2.1` | Channel Management |
| `ChannelManagement/header.1.2.2` | 3 ACTIVE CHANNELS |
| `ChannelManagement/header.2.1.2` | New |
| `ChannelManagement/main.1.1.1.2.1.1` | TPT Gaming |
| `ChannelManagement/main.1.1.1.2.1.2` | VI |
| `ChannelManagement/main.1.1.1.2.2` | @tpt.gaming · TikTok & Shorts |
| `ChannelManagement/main.1.2.1.1` | Default Export |
| `ChannelManagement/main.1.2.1.2` | 1080p60 · H.265 |
| `ChannelManagement/main.1.2.2.1` | Auto-Match Rule |
| `ChannelManagement/main.1.2.2.2` | /Movies/Valorant |
| `ChannelManagement/main.1.3.1` | #valorant |
| `ChannelManagement/main.1.3.2` | #tptgaming |
| `ChannelManagement/main.1.3.3` | #clutch |
| `ChannelManagement/main.2.1.1.2.1.1` | TPT Tech |
| `ChannelManagement/main.2.1.1.2.1.2` | EN/VI |
| `ChannelManagement/main.2.1.1.2.2` | @tpt.tech · TikTok & Reels |
| `ChannelManagement/main.2.2.1.1` | Default Export |
| `ChannelManagement/main.2.2.1.2` | 4:5 Carousel + 1080p |
| `ChannelManagement/main.2.2.2.1` | Auto-Match Rule |
| `ChannelManagement/main.2.2.2.2` | /DCIM/DeskSetup |
| `ChannelManagement/main.2.3.1` | #desksetup |
| `ChannelManagement/main.2.3.2` | #goclamviec |
| `ChannelManagement/main.2.3.3` | #tpttech |
| `ChannelManagement/main.3.1.2.1` | Channel Routing & Automation |
| `ChannelManagement/main.3.1.2.2` | Configure on-demand classification rules |
| `ChannelManagement/ch-sheet-title` | Channel Preset |
| `ChannelManagement/channel-sheet.2.3.1` | Channel Name |
| `ChannelManagement/channel-sheet.2.3.2` | TPT Gaming |
| `ChannelManagement/channel-sheet.2.4.1` | Default Hashtag Pool |
| `ChannelManagement/channel-sheet.2.4.2` | #valorant #tptgaming #clutch |
| `ChannelManagement/channel-sheet.2.5.1.1` | Cancel |
| `ChannelManagement/channel-sheet.2.5.2.1` | Save Channel |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `ChannelManagement/main` | main |
| `ChannelManagement/main.1` | article |
| `ChannelManagement/main.1.1` | div |
| `ChannelManagement/main.1.2` | div |
| `ChannelManagement/main.1.3` | div |
| `ChannelManagement/main.2` | article |
| `ChannelManagement/main.2.1` | div |
| `ChannelManagement/main.2.2` | div |
| `ChannelManagement/main.2.3` | div |
| `ChannelManagement/main.3` | a |
| `ChannelManagement/main.3.1` | div |
| `ChannelManagement/main.3.2` | span |