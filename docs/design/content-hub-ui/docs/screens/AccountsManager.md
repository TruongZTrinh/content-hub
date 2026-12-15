# AccountsManager
Original: `reference/stitch-export/multi_account_manager/code.html`
Native: `src/screens/AccountsManager.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| AccountsManager/header.2.1 | Settings | SettingsManagement | press |
| AccountsManager/theme-toggle | Toggle color theme | Host operation / UI state | press |
| AccountsManager/open-switcher | Switch | Host operation / UI state | press |
| AccountsManager/main.2.1.2 | + Add Account | Host operation / UI state | press |
| AccountsManager/main.2.2.2 | 1 QUEUED | MultiAccountPublishing | press |
| AccountsManager/main.2.3.2 | 2 QUEUED | MultiAccountPublishing | press |
| AccountsManager/main.3.2 | Refresh | Host operation / UI state | press |
| AccountsManager/nav.1 | Home | HomeWorkspace | press |
| AccountsManager/nav.2 | Library | ContentLibrary | press |
| AccountsManager/nav.3.1 | Create Content Package | ContentPackageEditor | press |
| AccountsManager/nav.4 | Publishing | MultiAccountPublishing | press |
| AccountsManager/nav.5 | Accounts | AccountsManager | press |
| AccountsManager/switcher-scrim | Dismiss overlay | Host operation / UI state | press |
| AccountsManager/close-switcher | Close switcher | Host operation / UI state | press |
| AccountsManager/dismiss-switcher | Launch TikTok (@tpt.cats) | Host operation / UI state | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `AccountsManager/header.1.2.1` | Accounts |
| `AccountsManager/header.1.2.2` | 7 CONFIGURED · NO PASSWORDS |
| `AccountsManager/main.1.1.1` | LAST CONFIRMED: @tpt.tech |
| `AccountsManager/main.1.1.2` | Quick TikTok Switcher |
| `AccountsManager/main.1.1.3` | Optional handoff · Manual fallback ready |
| `AccountsManager/main.1.2.1` | Switch |
| `AccountsManager/accounts-heading` | Managed Creator Accounts |
| `AccountsManager/main.2.1.2.1` | + Add Account |
| `AccountsManager/main.2.2.1.2.1.1` | @tpt.tech |
| `AccountsManager/main.2.2.1.2.2` | TikTok · Technology · VI/EN |
| `AccountsManager/main.2.2.2.1` | 1 QUEUED |
| `AccountsManager/main.2.3.1.2.1` | @ptplay.vn |
| `AccountsManager/main.2.3.1.2.2` | TikTok & Shorts · Gaming · VI |
| `AccountsManager/main.2.3.2.1` | 2 QUEUED |
| `AccountsManager/main.2.4.1.1` | TC |
| `AccountsManager/main.2.4.1.2.1` | @tpt.cats |
| `AccountsManager/main.2.4.1.2.2` | TikTok & Reels · Cats EN/VN |
| `AccountsManager/main.2.4.2` | IDLE |
| `AccountsManager/main.2.5.1.1` | EP |
| `AccountsManager/main.2.5.1.2.1` | @english.pt4 |
| `AccountsManager/main.2.5.1.2.2` | IG & TikTok · English Learning |
| `AccountsManager/main.2.5.2` | IDLE |
| `AccountsManager/main.3.1.1` | Account Hub Metadata Link |
| `AccountsManager/main.3.1.2` | Optional profile sync · Zero credentials stored |
| `AccountsManager/main.3.2.1` | Refresh |
| `AccountsManager/nav.1.2` | Home |
| `AccountsManager/nav.2.2` | Library |
| `AccountsManager/nav.4.2` | Publishing |
| `AccountsManager/nav.5.2` | Accounts |
| `AccountsManager/switcher-title` | Switch TikTok Account |
| `AccountsManager/switcher-sheet.2.3.2` | Current confirmed: @tpt.tech. Target: @tpt.cats. If Android Accessibility automation is disabled or TikTok UI differs, manual switching fallback opens TikTok directly. |
| `AccountsManager/switcher-sheet.2.4.1` | Launch TikTok (@tpt.cats) |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `AccountsManager/main` | main |
| `AccountsManager/main.1` | section |
| `AccountsManager/main.1.1` | div |
| `AccountsManager/main.2` | section |
| `AccountsManager/main.2.1` | div |
| `AccountsManager/main.2.2` | article |
| `AccountsManager/main.2.3` | article |
| `AccountsManager/main.2.4` | article |
| `AccountsManager/main.2.5` | article |
| `AccountsManager/main.3` | section |
| `AccountsManager/main.3.1` | div |
| `AccountsManager/main.3.2` | button |