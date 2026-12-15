# AutomationBuilder
Original: `reference/stitch-export/automation_rule_builder/code.html`
Native: `src/screens/AutomationBuilder.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| AutomationBuilder/header.1.1 | Back to Settings | SettingsManagement | press |
| AutomationBuilder/run-rules-btn | Run Now | Host operation / UI state | press |
| AutomationBuilder/theme-toggle | Toggle color theme | Host operation / UI state | press |
| AutomationBuilder/main.2.1.2 | Toggle Auto-Route Valorant Clips | Host operation / UI state | press |
| AutomationBuilder/main.3.1.2 | Toggle Strip EXIF rule | Host operation / UI state | press |
| AutomationBuilder/main.4 | Create Automation Rule | Host operation / UI state | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `AutomationBuilder/header.1.2.1` | Automation Rules |
| `AutomationBuilder/header.1.2.2` | WHEN → IF → THEN |
| `AutomationBuilder/header.2.1.2` | Run Now |
| `AutomationBuilder/main.1.2` | Rules execute on-demand during folder scans, imports, or downloads while Content Hub is open. No closed-app background polling. |
| `AutomationBuilder/main.2.1.1.2` | Auto-Route Valorant Clips |
| `AutomationBuilder/main.2.2.1.1` | WHEN |
| `AutomationBuilder/main.2.2.1.2` | Folder scan finds new MP4/MOV |
| `AutomationBuilder/main.2.2.2.1` | IF |
| `AutomationBuilder/main.2.2.2.2` | Path includes /Valorant or 9:16 60fps |
| `AutomationBuilder/main.2.2.3.1` | THEN |
| `AutomationBuilder/main.2.2.3.2` | Assign @tpt.gaming + match DOCX |
| `AutomationBuilder/main.3.1.1.2` | Strip EXIF on Photo Carousel |
| `AutomationBuilder/main.3.2.1.1` | WHEN |
| `AutomationBuilder/main.3.2.1.2` | 3+ photos grouped into Package |
| `AutomationBuilder/main.3.2.2.1` | THEN |
| `AutomationBuilder/main.3.2.2.2` | Strip GPS/EXIF + resize 1080×1350 |
| `AutomationBuilder/main.4.2` | Create Automation Rule |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `AutomationBuilder/main` | main |
| `AutomationBuilder/main.1` | div |
| `AutomationBuilder/main.1.1` | span |
| `AutomationBuilder/main.1.2` | p |
| `AutomationBuilder/main.2` | article |
| `AutomationBuilder/main.2.1` | div |
| `AutomationBuilder/main.2.2` | div |
| `AutomationBuilder/main.3` | article |
| `AutomationBuilder/main.3.1` | div |
| `AutomationBuilder/main.3.2` | div |
| `AutomationBuilder/main.4` | button |
| `AutomationBuilder/main.4.1` | span |
| `AutomationBuilder/main.4.2` | span |