# MediaDownloader
Original: `reference/stitch-export/media_downloader/code.html`
Native: `src/screens/MediaDownloader.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| MediaDownloader/header.1.1 | Back to Home | HomeWorkspace | press |
| MediaDownloader/theme-toggle | Toggle color theme | Host operation / UI state | press |
| MediaDownloader/main.1.1.2 | Media URL | Host operation / UI state | input |
| MediaDownloader/main.1.1.3 | Paste | Host operation / UI state | press |
| MediaDownloader/main.2.2.1 | 1080p60 | Host operation / UI state | press |
| MediaDownloader/main.2.2.2 | 720p | Host operation / UI state | press |
| MediaDownloader/main.2.2.3 | Audio M4A | Host operation / UI state | press |
| MediaDownloader/main.2.3 | Download & Import (64 MB) | Host operation / UI state | press |
| MediaDownloader/main.3.2.3.2 | Cancel | Host operation / UI state | press |
| MediaDownloader/main.3.3.2 | Retry | Host operation / UI state | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `MediaDownloader/header.1.2.1` | Media Downloader |
| `MediaDownloader/header.1.2.2` | AUTHORIZED SOURCES ONLY |
| `MediaDownloader/main.1.1.2` | https://youtube.com/shorts/tpt-setup-2026 |
| `MediaDownloader/main.1.1.3.1` | Paste |
| `MediaDownloader/main.1.2.1.2` | Auto-import to Smart Inbox |
| `MediaDownloader/main.1.2.2` | ON |
| `MediaDownloader/preview-heading` | TPT Desk Setup Tour (Raw) |
| `MediaDownloader/main.2.1.2.2` | Creator: @tpt.tech · Public / Authorized |
| `MediaDownloader/main.2.1.2.3` | 00:48 · 60fps |
| `MediaDownloader/main.2.2.1.1` | 1080p60 |
| `MediaDownloader/main.2.2.2.1` | 720p |
| `MediaDownloader/main.2.2.3.1` | Audio M4A |
| `MediaDownloader/main.2.3.2` | Download & Import (64 MB) |
| `MediaDownloader/queue-heading` | Download Queue (2) |
| `MediaDownloader/main.3.2.1.1` | Saigon_Street_Broll_04.mp4 |
| `MediaDownloader/main.3.2.1.2` | 64% |
| `MediaDownloader/main.3.2.3.1` | 42 / 65 MB · Auto-import ON |
| `MediaDownloader/main.3.2.3.2.1` | Cancel |
| `MediaDownloader/main.3.3.1.1` | Podcast_Clip_Ep12.mp4 |
| `MediaDownloader/main.3.3.1.2` | Network interrupted |
| `MediaDownloader/main.3.3.2.1` | Retry |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `MediaDownloader/main` | main |
| `MediaDownloader/main.1` | section |
| `MediaDownloader/main.1.1` | div |
| `MediaDownloader/main.1.2` | div |
| `MediaDownloader/main.2` | section |
| `MediaDownloader/main.2.1` | div |
| `MediaDownloader/main.2.2` | div |
| `MediaDownloader/main.2.3` | button |
| `MediaDownloader/main.3` | section |
| `MediaDownloader/main.3.2` | div |
| `MediaDownloader/main.3.3` | div |