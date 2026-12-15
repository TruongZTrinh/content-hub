# ContentPlanner
Original: `reference/stitch-export/content_planner/code.html`
Native: `src/screens/ContentPlanner.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| ContentPlanner/header.1.1 | Back to Publishing | MultiAccountPublishing | press |
| ContentPlanner/header.2.1.1 | Week | Host operation / UI state | press |
| ContentPlanner/header.2.1.2 | Month | Host operation / UI state | press |
| ContentPlanner/theme-toggle | Toggle color theme | Host operation / UI state | press |
| ContentPlanner/main.1.1 | Mon 14 | Host operation / UI state | press |
| ContentPlanner/main.1.2 | Tue 15 | Host operation / UI state | press |
| ContentPlanner/main.1.3 | Wed 16 | Host operation / UI state | press |
| ContentPlanner/main.1.4 | Thu 17 | Host operation / UI state | press |
| ContentPlanner/main.1.5 | Fri 18 | Host operation / UI state | press |
| ContentPlanner/main.1.6 | Sat 19 | Host operation / UI state | press |
| ContentPlanner/main.1.7 | Sun 20 | Host operation / UI state | press |
| ContentPlanner/main.3.2 | Reschedule | MultiAccountPublishing | press |
| ContentPlanner/footer.1 | Plan New Content | ContentPackageEditor | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `ContentPlanner/header.1.2.1` | Content Planner |
| `ContentPlanner/header.1.2.2` | DECEMBER 2026 · REMINDERS |
| `ContentPlanner/header.2.1.1.1` | Week |
| `ContentPlanner/header.2.1.2.1` | Month |
| `ContentPlanner/main.1.1.1` | Mon |
| `ContentPlanner/main.1.1.2` | 14 |
| `ContentPlanner/main.1.2.1` | Tue |
| `ContentPlanner/main.1.2.2` | 15 |
| `ContentPlanner/main.1.3.1` | Wed |
| `ContentPlanner/main.1.3.2` | 16 |
| `ContentPlanner/main.1.4.1` | Thu |
| `ContentPlanner/main.1.4.2` | 17 |
| `ContentPlanner/main.1.5.1` | Fri |
| `ContentPlanner/main.1.5.2` | 18 |
| `ContentPlanner/main.1.6.1` | Sat |
| `ContentPlanner/main.1.6.2` | 19 |
| `ContentPlanner/main.1.7.1` | Sun |
| `ContentPlanner/main.1.7.2` | 20 |
| `ContentPlanner/today-heading` | Today · Dec 15 (2) |
| `ContentPlanner/main.2.1.2` | Manual publish reminder |
| `ContentPlanner/main.2.2.2.1.1` | Góc làm việc TPT 2026 |
| `ContentPlanner/main.2.2.2.1.2` | Ready |
| `ContentPlanner/main.2.2.2.2` | 19:30 · @tpt.tech · Technology |
| `ContentPlanner/main.2.3.2.1.1` | Valorant_Clutch_Lotus.mp4 |
| `ContentPlanner/main.2.3.2.1.2` | Needs Cut |
| `ContentPlanner/main.2.3.2.2` | 21:00 · @ptplay.vn · Gaming |
| `ContentPlanner/main.3.1.1` | Missed Plan · Dec 14 |
| `ContentPlanner/main.3.1.2` | Saigon_Night_Vlog_02.mp4 (@tpt.vlog) |
| `ContentPlanner/main.3.2.1` | Reschedule |
| `ContentPlanner/footer.1.2` | Plan New Content |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `ContentPlanner/main` | main |
| `ContentPlanner/main.1` | section |
| `ContentPlanner/main.1.1` | button |
| `ContentPlanner/main.1.2` | button |
| `ContentPlanner/main.1.3` | button |
| `ContentPlanner/main.1.4` | button |
| `ContentPlanner/main.1.5` | button |
| `ContentPlanner/main.1.6` | button |
| `ContentPlanner/main.1.7` | button |
| `ContentPlanner/main.2` | section |
| `ContentPlanner/main.2.1` | div |
| `ContentPlanner/main.2.2` | article |
| `ContentPlanner/main.2.3` | article |
| `ContentPlanner/main.3` | section |
| `ContentPlanner/main.3.1` | div |
| `ContentPlanner/main.3.2` | a |