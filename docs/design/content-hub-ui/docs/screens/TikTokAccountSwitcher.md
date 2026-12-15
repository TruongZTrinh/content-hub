# TikTokAccountSwitcher
Original: `reference/stitch-export/tiktok_quick_account_switcher/code.html`
Native: `src/screens/TikTokAccountSwitcher.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| TikTokAccountSwitcher/header.1.1 | Back to Accounts | AccountsManager | press |
| TikTokAccountSwitcher/theme-toggle | Toggle color theme | Host operation / UI state | press |
| TikTokAccountSwitcher/main.1.1 | 1. Select | Host operation / UI state | press |
| TikTokAccountSwitcher/main.1.2 | 2. Verify | Host operation / UI state | press |
| TikTokAccountSwitcher/main.1.3 | 3. Permission | Host operation / UI state | press |
| TikTokAccountSwitcher/main.1.4 | 4. Fallback | Host operation / UI state | press |
| TikTokAccountSwitcher/main.1.5 | 5. Cancelled | Host operation / UI state | press |
| TikTokAccountSwitcher/main.2.2.2 | @tpt.gaming Valorant & FPS Clips | Host operation / UI state | choice |
| TikTokAccountSwitcher/main.2.3.2 | @tpt.tech Desk Setup & Gear | Host operation / UI state | choice |
| TikTokAccountSwitcher/main.2.4 | Switch & Open TikTok | Host operation / UI state | press |
| TikTokAccountSwitcher/main.3.2.1 | Wrong Account | Host operation / UI state | press |
| TikTokAccountSwitcher/main.3.2.2 | Confirmed, Share | PublishingDetail | press |
| TikTokAccountSwitcher/main.4.2.1 | Use Manual | Host operation / UI state | press |
| TikTokAccountSwitcher/main.4.2.2 | Open Settings | SettingsManagement | press |
| TikTokAccountSwitcher/main.5.2 | Open TikTok Manually | Host operation / UI state | press |
| TikTokAccountSwitcher/main.6.2 | Return to Queue | MultiAccountPublishing | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `TikTokAccountSwitcher/header.1.2.1` | TikTok Switcher |
| `TikTokAccountSwitcher/header.1.2.2` | AUTHORIZED HANDOFF |
| `TikTokAccountSwitcher/main.1.1.1` | 1. Select |
| `TikTokAccountSwitcher/main.1.2.1` | 2. Verify |
| `TikTokAccountSwitcher/main.1.3.1` | 3. Permission |
| `TikTokAccountSwitcher/main.1.4.1` | 4. Fallback |
| `TikTokAccountSwitcher/main.1.5.1` | 5. Cancelled |
| `TikTokAccountSwitcher/main.2.1.1` | Select TikTok Account |
| `TikTokAccountSwitcher/main.2.1.2` | NO PASSWORDS |
| `TikTokAccountSwitcher/main.2.2.1.2.1` | @tpt.gaming |
| `TikTokAccountSwitcher/main.2.2.1.2.2` | Valorant & FPS Clips |
| `TikTokAccountSwitcher/main.2.3.1.2.1` | @tpt.tech |
| `TikTokAccountSwitcher/main.2.3.1.2.2` | Desk Setup & Gear |
| `TikTokAccountSwitcher/main.2.4.2` | Switch & Open TikTok |
| `TikTokAccountSwitcher/main.3.1.2.1` | Verify Active Account |
| `TikTokAccountSwitcher/main.3.1.2.2` | Confirm TikTok is on @tpt.gaming before sharing |
| `TikTokAccountSwitcher/main.3.2.1.1` | Wrong Account |
| `TikTokAccountSwitcher/main.3.2.2.1` | Confirmed, Share |
| `TikTokAccountSwitcher/main.4.1.2.1` | Optional Switcher Permission |
| `TikTokAccountSwitcher/main.4.1.2.2` | User-authorized Android App Switcher helper is disabled. Enable it in Settings or use Manual Fallback anytime. |
| `TikTokAccountSwitcher/main.4.2.1.1` | Use Manual |
| `TikTokAccountSwitcher/main.4.2.2.1` | Open Settings |
| `TikTokAccountSwitcher/main.5.1.2.1` | Manual Switch Fallback |
| `TikTokAccountSwitcher/main.5.1.2.2` | TikTok layout changed or auto-switch skipped. Copy caption, open TikTok, and switch to @tpt.gaming manually. |
| `TikTokAccountSwitcher/main.5.2.2` | Open TikTok Manually |
| `TikTokAccountSwitcher/main.6.1.2.1` | Switch Cancelled or Unavailable |
| `TikTokAccountSwitcher/main.6.1.2.2` | TikTok app not detected or switch cancelled by user. Your package remains safely queued. |
| `TikTokAccountSwitcher/main.6.2.1` | Return to Queue |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `TikTokAccountSwitcher/main` | main |
| `TikTokAccountSwitcher/main.1` | div |
| `TikTokAccountSwitcher/main.1.1` | button |
| `TikTokAccountSwitcher/main.1.2` | button |
| `TikTokAccountSwitcher/main.1.3` | button |
| `TikTokAccountSwitcher/main.1.4` | button |
| `TikTokAccountSwitcher/main.1.5` | button |
| `TikTokAccountSwitcher/panel-select` | section |
| `TikTokAccountSwitcher/main.2.1` | div |
| `TikTokAccountSwitcher/main.2.2` | label |
| `TikTokAccountSwitcher/main.2.3` | label |
| `TikTokAccountSwitcher/main.2.4` | button |
| `TikTokAccountSwitcher/panel-verify` | section |
| `TikTokAccountSwitcher/main.3.1` | div |
| `TikTokAccountSwitcher/main.3.2` | div |
| `TikTokAccountSwitcher/panel-permission` | section |
| `TikTokAccountSwitcher/main.4.1` | div |
| `TikTokAccountSwitcher/main.4.2` | div |
| `TikTokAccountSwitcher/panel-fallback` | section |
| `TikTokAccountSwitcher/main.5.1` | div |
| `TikTokAccountSwitcher/main.5.2` | button |
| `TikTokAccountSwitcher/panel-unavailable` | section |
| `TikTokAccountSwitcher/main.6.1` | div |
| `TikTokAccountSwitcher/main.6.2` | a |