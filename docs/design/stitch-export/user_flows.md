# Content Hub — Complete User Flows (`USER_FLOWS.md`)

## Primary End-to-End Creator Workflow

```
Download / Import ─▶ Smart Inbox (Detect & Match) ─▶ Content Library / Package Editor ─▶ MediaTools (Lossless Cut / Re-export) ─▶ Multi-Account Publishing ─▶ Confirm Publication
```

### Flow 1: Authorized Media Download → Smart Inbox → Package Ready
1. User taps central **Quick Actions** button → **Download media** (or shares a URL into Content Hub via Android Share Intent).
2. In **Media Downloader**, user pastes URL, inspects creator attribution & available quality streams (`1080p60`, `720p`), and enables **Auto-import to Smart Inbox**.
3. **Smart Inbox** detects the new file, pairs it with any matching `.docx`, `.txt`, or `.md` caption document, flags duplicates or missing captions, and suggests a target channel.
4. User taps **Prepare** to open **Content Package Editor**.

### Flow 2: Long Gameplay Recording → Lossless Cut / Re-export → Library
1. From **Home → Continue where you left off** or **MediaTools**, user opens **Lossless Video Editor** on a `4.2 GB` gameplay recording.
2. User enables **Keyframe Snap**, marks multiple keep segments, removes dead lobby segments, and verifies **Lossless Mode** (`Zero re-encoding · ~3.2s`).
3. If platform compression or codec conversion is needed, user routes to **Video Re-export**, selects `1080p60 · H.265`, keeps **Preserve Original** enabled, and saves to **Content Library** or directly to **Content Package Editor**.

### Flow 3: Package Assembly → Multi-Account Publishing → Explicit Confirmation
1. In **Content Package Editor**, user orders carousel slides, copies caption/hashtags/attribution individually or via **Copy All Text**, and verifies target account readiness.
2. User taps **Publish Now** → opens **Multi-Account Publishing**.
3. User taps **Copy Caption** and **Share Media** (Android Native Share Sheet). When sharing to TikTok, **Quick Account Switcher** displays a **Manual Fallback** reminder if automatic switching is unavailable.
4. Content Hub moves the item to **Awaiting Confirmation** and only logs it to **Publishing History** after the user taps **Confirm Published**.

---

## Secondary & Management Flows
- **Content Library:** Switch Grid/List views, filter by Videos/Photos/Carousels/Drafts, inspect source & attribution metadata, and batch-select items for packaging or export.
- **Settings & Management:** Configure watched folders, auto-classification rules, caption templates, connected accounts, storage limits, backup/restore, Light/Dark theme, and English/Vietnamese language.
