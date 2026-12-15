# PublishingDetail
Original: `reference/stitch-export/publishing_detail_confirmation/code.html`
Native: `src/screens/PublishingDetail.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| PublishingDetail/header.1.1 | Back to Publishing | MultiAccountPublishing | press |
| PublishingDetail/theme-toggle | Toggle color theme | Host operation / UI state | press |
| PublishingDetail/main.1.2.2 | Switch | TikTokAccountSwitcher | press |
| PublishingDetail/copy-caption-btn | Copy | Host operation / UI state | press |
| PublishingDetail/main.3.2 | Open TikTok & Share Carousel | TikTokAccountSwitcher | press |
| PublishingDetail/confirm-pub-btn | Confirm Posted | Host operation / UI state | press |
| PublishingDetail/main.4.2.2 | Mark Failed | Host operation / UI state | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `PublishingDetail/header.1.2.1` | Publish & Confirm |
| `PublishingDetail/header.1.2.2` | AWAITING CONFIRMATION |
| `PublishingDetail/main.1.1.2.1` | Góc làm việc TPT 2026 |
| `PublishingDetail/main.1.1.2.2` | 4 slides · 1080×1350 · Ready |
| `PublishingDetail/main.1.2.1.2.1` | @tpt.tech |
| `PublishingDetail/main.1.2.1.2.2` | Selected target account |
| `PublishingDetail/main.1.2.2.1` | Switch |
| `PublishingDetail/main.2.1.1` | 1. Caption & Hashtags |
| `PublishingDetail/copy-label` | Copy |
| `PublishingDetail/main.2.2` | Nâng cấp góc setup tối giản 2026: màn hình OLED, đèn monitor bar và phím custom gõ cực êm. #goclamviec #desksetup #tpttech |
| `PublishingDetail/main.3.1` | 2. Launch & Share Media |
| `PublishingDetail/main.3.2.2` | Open TikTok & Share Carousel |
| `PublishingDetail/main.4.1.1` | 3. Confirm Publication Status |
| `PublishingDetail/main.4.1.2` | Content Hub never marks a post as published automatically. Confirm after posting in TikTok. |
| `PublishingDetail/main.4.2.1.2` | Confirm Posted |
| `PublishingDetail/main.4.2.2.2` | Mark Failed |
| `PublishingDetail/main.4.3.2` | Marked Published · Archived to History |
| `PublishingDetail/main.5.1` | Activity Log |
| `PublishingDetail/main.5.2.1` | 19:22 · Package verified |
| `PublishingDetail/main.5.2.2` | OK |
| `PublishingDetail/main.5.3.1` | 19:28 · Caption copied |
| `PublishingDetail/main.5.3.2` | OK |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `PublishingDetail/main` | main |
| `PublishingDetail/main.1` | section |
| `PublishingDetail/main.1.1` | div |
| `PublishingDetail/main.1.2` | div |
| `PublishingDetail/main.2` | section |
| `PublishingDetail/main.2.1` | div |
| `PublishingDetail/main.2.2` | p |
| `PublishingDetail/main.3` | section |
| `PublishingDetail/main.3.1` | span |
| `PublishingDetail/main.3.2` | a |
| `PublishingDetail/main.4` | section |
| `PublishingDetail/main.4.1` | div |
| `PublishingDetail/main.4.2` | div |
| `PublishingDetail/main.5` | section |
| `PublishingDetail/main.5.1` | span |
| `PublishingDetail/main.5.2` | div |
| `PublishingDetail/main.5.3` | div |