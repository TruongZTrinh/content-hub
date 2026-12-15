# MultiAccountPublishing
Original: `reference/stitch-export/multi_account_publishing/code.html`
Native: `src/screens/MultiAccountPublishing.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| MultiAccountPublishing/open-switcher | Switcher | Host operation / UI state | press |
| MultiAccountPublishing/theme-toggle | Toggle color theme | Host operation / UI state | press |
| MultiAccountPublishing/main.1.1 | @tpt.gaming TikTok · Verified | Host operation / UI state | press |
| MultiAccountPublishing/main.1.2 | @tpt.tech Instagram · 1 | Host operation / UI state | press |
| MultiAccountPublishing/tab-queue | Queue (2) | Host operation / UI state | press |
| MultiAccountPublishing/tab-history | History (14) | Host operation / UI state | press |
| MultiAccountPublishing/main.2.2.1.2.1 | Copy Caption | Host operation / UI state | press |
| MultiAccountPublishing/main.2.2.1.2.2 | Confirm Published | Host operation / UI state | press |
| MultiAccountPublishing/main.2.2.2.2.1 | Copy Caption | Host operation / UI state | press |
| MultiAccountPublishing/main.2.2.2.2.2 | Share Media | Host operation / UI state | press |
| MultiAccountPublishing/nav.1 | Home | HomeWorkspace | press |
| MultiAccountPublishing/nav.2 | Library | ContentLibrary | press |
| MultiAccountPublishing/nav.3.1 | Create Content Package | ContentPackageEditor | press |
| MultiAccountPublishing/nav.4 | Publishing | MultiAccountPublishing | press |
| MultiAccountPublishing/nav.5 | Accounts | AccountsManager | press |
| MultiAccountPublishing/switcher-scrim | Dismiss overlay | Host operation / UI state | press |
| MultiAccountPublishing/close-switcher | Close switcher | Host operation / UI state | press |
| MultiAccountPublishing/dismiss-switcher-btn | Copy Caption & Open TikTok | Host operation / UI state | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `MultiAccountPublishing/header.1.2.1` | Publishing |
| `MultiAccountPublishing/header.1.2.2` | MULTI-ACCOUNT QUEUE |
| `MultiAccountPublishing/header.2.1.2` | Switcher |
| `MultiAccountPublishing/main.1.1.2.1` | @tpt.gaming |
| `MultiAccountPublishing/main.1.1.2.2` | TikTok · Verified |
| `MultiAccountPublishing/main.1.2.2.1` | @tpt.tech |
| `MultiAccountPublishing/main.1.2.2.2` | Instagram · 1 |
| `MultiAccountPublishing/main.2.1.1.2` | Queue (2) |
| `MultiAccountPublishing/main.2.1.2.2` | History (14) |
| `MultiAccountPublishing/main.2.2.1.1.2.1.1` | Valorant_Clutch_Lotus.mp4 |
| `MultiAccountPublishing/main.2.2.1.1.2.1.2` | Confirm |
| `MultiAccountPublishing/main.2.2.1.1.2.2` | Shared to TikTok. Confirm once posted on @tpt.gaming. |
| `MultiAccountPublishing/main.2.2.1.2.1.2` | Copy Caption |
| `MultiAccountPublishing/main.2.2.1.2.2.2` | Confirm Published |
| `MultiAccountPublishing/main.2.2.2.1.2.1.1` | Góc làm việc TPT 2026 |
| `MultiAccountPublishing/main.2.2.2.1.2.1.2` | Ready |
| `MultiAccountPublishing/main.2.2.2.1.2.2` | @tpt.tech · Scheduled 19:30 · 4 slides |
| `MultiAccountPublishing/main.2.2.2.2.1.2` | Copy Caption |
| `MultiAccountPublishing/main.2.2.2.2.2.2` | Share Media |
| `MultiAccountPublishing/main.2.3.1.1.1` | Setup_Keycaps_Macro.mp4 |
| `MultiAccountPublishing/main.2.3.1.1.2` | @tpt.tech · Confirmed Yesterday 20:15 |
| `MultiAccountPublishing/nav.1.2` | Home |
| `MultiAccountPublishing/nav.2.2` | Library |
| `MultiAccountPublishing/nav.4.2` | Publishing |
| `MultiAccountPublishing/nav.5.2` | Accounts |
| `MultiAccountPublishing/switcher-title` | Quick Account Switcher |
| `MultiAccountPublishing/switcher-sheet.2.3.2.1` | Manual Fallback Required (TikTok) |
| `MultiAccountPublishing/switcher-sheet.2.3.2.2` | TikTok does not allow external apps to switch accounts automatically. Verify @tpt.gaming is active in TikTok before tapping Post. |
| `MultiAccountPublishing/switcher-sheet.2.4.1` | Copy Caption & Open TikTok |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `MultiAccountPublishing/main` | main |
| `MultiAccountPublishing/main.1` | section |
| `MultiAccountPublishing/main.1.1` | button |
| `MultiAccountPublishing/main.1.2` | button |
| `MultiAccountPublishing/main.2` | div |
| `MultiAccountPublishing/main.2.1` | div |
| `MultiAccountPublishing/main.2.2.1` | article |
| `MultiAccountPublishing/main.2.2.2` | article |