# ContentPackageEditor
Original: `reference/stitch-export/content_package_editor/code.html`
Native: `src/screens/ContentPackageEditor.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| ContentPackageEditor/header.1.1 | Back to Smart Inbox | SmartInbox | press |
| ContentPackageEditor/theme-toggle | Toggle color theme | Host operation / UI state | press |
| ContentPackageEditor/main.1.2.4 | Add | Host operation / UI state | press |
| ContentPackageEditor/main.2.1.2.1 | Format | Host operation / UI state | press |
| ContentPackageEditor/main.2.1.2.2 | Copy | Host operation / UI state | press |
| ContentPackageEditor/caption-text |  | Host operation / UI state | input |
| ContentPackageEditor/main.3.1.2 | Copy Tags | Host operation / UI state | press |
| ContentPackageEditor/main.4.1.2 | Copy | Host operation / UI state | press |
| ContentPackageEditor/main.4.2.1 | @tpt.tech · IG | Host operation / UI state | press |
| ContentPackageEditor/main.4.2.2 | @tpt.shorts · YT | Host operation / UI state | press |
| ContentPackageEditor/copy-all-btn | Copy All Text | Host operation / UI state | press |
| ContentPackageEditor/footer.2 | Publish Now | MultiAccountPublishing | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `ContentPackageEditor/header.1.2.1` | Content Package |
| `ContentPackageEditor/header.1.2.2` | READY TO PUBLISH |
| `ContentPackageEditor/media-strip-heading` | Carousel Media (4 slides) |
| `ContentPackageEditor/main.1.1.2` | 4:5 · Drag to reorder |
| `ContentPackageEditor/main.1.2.1.2` | 1 |
| `ContentPackageEditor/main.1.2.2.2` | 2 |
| `ContentPackageEditor/main.1.2.3.2` | 3 |
| `ContentPackageEditor/main.1.2.4.2` | Add |
| `ContentPackageEditor/caption-heading` | Caption |
| `ContentPackageEditor/main.2.1.1.2` | · setup_notes.docx |
| `ContentPackageEditor/main.2.1.2.1.2` | Format |
| `ContentPackageEditor/main.2.1.2.2.2` | Copy |
| `ContentPackageEditor/caption-text` | Góc làm việc tối giản 2026 của team TPT: gọn gàng dây cáp, màn hình 34" chuẩn màu và preset xuất video 60fps không mất nét. |
| `ContentPackageEditor/main.2.3.1` | 132 / 2,200 chars |
| `ContentPackageEditor/main.2.3.2` | Vietnamese + English |
| `ContentPackageEditor/hashtags-heading` | Hashtags (4) |
| `ContentPackageEditor/main.3.1.2.2` | Copy Tags |
| `ContentPackageEditor/main.3.2.1` | #setupgoclamviec |
| `ContentPackageEditor/main.3.2.2` | #tptworkspace |
| `ContentPackageEditor/main.3.2.3` | #desksetup2026 |
| `ContentPackageEditor/main.3.2.4` | #creatortools |
| `ContentPackageEditor/attr-heading` | Attribution & Targets |
| `ContentPackageEditor/main.4.1.2.2` | Copy |
| `ContentPackageEditor/main.4.2.1.2` | @tpt.tech · IG |
| `ContentPackageEditor/main.4.2.2.2` | @tpt.shorts · YT |
| `ContentPackageEditor/copy-all-label` | Copy All Text |
| `ContentPackageEditor/footer.2.2` | Publish Now |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `ContentPackageEditor/main` | main |
| `ContentPackageEditor/main.1` | section |
| `ContentPackageEditor/main.1.1` | div |
| `ContentPackageEditor/main.1.2` | div |
| `ContentPackageEditor/main.2` | section |
| `ContentPackageEditor/main.2.1` | div |
| `ContentPackageEditor/main.2.3` | div |
| `ContentPackageEditor/main.3` | section |
| `ContentPackageEditor/main.3.1` | div |
| `ContentPackageEditor/main.3.2` | div |
| `ContentPackageEditor/main.4` | section |
| `ContentPackageEditor/main.4.1` | div |
| `ContentPackageEditor/main.4.2` | div |