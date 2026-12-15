# Content Hub — Complete User Flows (`USER_FLOWS.md`)

## Primary End-to-End Creator Workflow

```
Download / Import ─▶ Smart Inbox (Detect & Match) ─▶ Content Library / Package Editor ─▶ MediaTools (Cut / Re-export / Image & Audio) ─▶ Multi-Account Publishing ─▶ Confirm Publication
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
4. For photo carousels or voiceovers, **Image & Audio Tools** handles `4:5` / `9:16` cropping, EXIF/GPS stripping, and `MP3/AAC/WAV` audio extraction.

### Flow 3: Package Assembly → TikTok Switcher → Explicit Confirmation
1. In **Content Package Editor**, user orders carousel slides, copies caption/hashtags/attribution individually or via **Copy All Text**, and verifies target account readiness.
2. User taps **Publish Now** → opens **Multi-Account Publishing** and **Publishing Detail & Confirmation**.
3. User taps **Copy** for the caption, launches **TikTok Quick Account Switcher** (supporting authorized switch, verification, permission-required prompt, manual fallback, and cancellation), and shares via Android Native Share Sheet.
4. Content Hub moves the item to **Awaiting Confirmation** and only logs it to **Publishing History** after the user explicitly taps **Confirm Posted**.

---

## Secondary, Search & Management Flows
- **Global Search:** Search across media files, packages, DOCX/MD caption snippets, channels, and tools with instant scope filters.
- **Channel & Automation Rules:** Define per-channel export presets and hashtag pools in **Channel Management**, and configure on-demand `When → If → Then` routing in **Automation Rule Builder**.
- **Backup & Restoration:** Export and restore `.chbackup` metadata bundles (packages, captions, channels, rules, preferences) without duplicating raw media files or storing any TikTok credentials.
- **Future Extensions (Deferred):** `AutoClip`, `Auto Montage`, AI caption assistance, and monetization are explicitly marked as future extensions outside the current build.
