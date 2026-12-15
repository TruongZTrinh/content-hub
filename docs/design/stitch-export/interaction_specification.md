# Content Hub — Complete Interaction Specification (`INTERACTION_SPEC.md`)

Every interactive element across all 10 screens, bottom sheets, dialogs, and overlays is specified below for autonomous Android implementation (360–412dp).

---

## 1. Global Floating Dock & Quick Actions Sheet

| Element | Trigger | Action | Destination | Presentation | Expected Result | Back / Dismissal | States |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Floating Dock Tabs** (`Home`, `Library`, `Publishing`, `Accounts`) | Tap tab | Switch root destination | Target root screen | In-place root swap | Active tab displays filled icon + teal pill indicator; scroll state preserved | Android Back on non-Home returns to Home | Default, Active, Badge count |
| **Central Quick Actions FAB** | Tap glowing teal-emerald bolt button | Open Quick Actions sheet | Quick Actions Sheet | Modal Bottom Sheet (`220ms`) | Presents 6 creator actions: Import media, Download media, Scan folders, Cut video, Re-export video, Create package | Tap scrim, drag down, or Android Back | Default, Pressed (`scale-95`), Disabled |
| **Quick Actions Items (6)** | Tap action tile | Dismiss sheet & launch workflow | Downloader / Folder Scan / Video Editor / Re-export / Package Editor | Push screen or system picker | Sheet exits (`160ms`) and opens target workflow | Android Back returns to caller | Default, Loading, Permission Error |
| **Theme & Language Toggles** | Tap top-bar pill/icon | Toggle Light/Dark or EN/VI | Current screen | Instant token/string swap | Persists preference locally | N/A | Light/Dark, EN/VI |

---

## 2. Home — Creator Workspace (`HomeWorkspace.html`)

| Element | Trigger | Action | Destination | Presentation | Expected Result | Back / Dismissal | States |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Continue Editing Hero Card** | Tap `Resume` or card | Reopen active timeline/draft | Video Editor or Package Editor | Push screen | Restores exact playhead timestamp or caption draft | Back returns to Home | Active, Empty (hidden) |
| **Status Pills** (`Ready`, `Awaiting Caption`, `Unclassified`) | Tap status tile | Jump to pre-filtered Smart Inbox | Smart Inbox | Root/Sub-view transition | Filters Smart Inbox to selected status | Back returns to Home | Default, Count (`tabular-nums`) |
| **Next Up Package Card** | Tap `Edit` or `Publish` | Open Package Editor or Publishing | Package Editor / Publishing | Push / Tab swap | Loads package context | Back returns to Home | Ready, Missing Caption |
| **Account Queue Rows** | Tap account row | Filter Publishing to account | Multi-Account Publishing | Tab swap + filter | Shows pending items for that channel | Back returns to Home | Queued, Confirm Needed, Unverified |
| **Active Task Progress** | Tap `Cancel` or row | Cancel job or open MediaTools | MediaTools / Confirm Dialog | Inline / Compact Dialog | Prompts cancel confirmation if running | Dismiss keeps job running | Running (%), Completed, Failed |

---

## 3. Smart Inbox (`SmartInbox.html`)

| Element | Trigger | Action | Destination | Presentation | Expected Result | Back / Dismissal | States |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Scan Folders Button** | Tap `Scan` | Scan watched folders for media & `.docx`/`.txt`/`.md` | Smart Inbox | Inline progress banner | Detects new files, runs auto-match, flags duplicates | Cancel aborts scan | Idle, Scanning, Success, Permission Error |
| **Filter Chips** (`All`, `Ready`, `Missing Caption`, `Duplicates`, `Ambiguous`) | Tap chip | Filter inbox items | Smart Inbox list | In-place filter | Updates visible list immediately | Tap `All` to reset | Unselected, Selected |
| **Batch Selection Checkbox / Long-Press** | Tap checkbox or long-press | Toggle multi-select mode | Contextual Batch Bar | Floating action bar | Enables `Create Packages`, `Assign Channel`, `Archive` | Tap `×` or Back exits | Unselected, Selected |
| **Duplicate / Ambiguous Action** | Tap `Compare & Merge` | Open conflict resolution sheet | Conflict Resolution Sheet | Compact Bottom Sheet | Side-by-side comparison to keep primary or link caption | Swipe down / Back | Warning, Resolved |
| **Prepare CTA** | Tap `Prepare` | Promote matched media + caption to editor | Content Package Editor | Push screen | Pre-fills media, extracted text, and channel | Back returns to Smart Inbox | Ready, Missing Caption |

---

## 4. Content Library (`ContentLibrary.html`)

| Element | Trigger | Action | Destination | Presentation | Expected Result | Back / Dismissal | States |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **View Mode Toggle** (Grid / List) | Tap grid/list icon | Switch media layout | In-place | Layout swap | Toggles 2-column media grid vs compact detail list | N/A | Grid, List |
| **Category / Channel Filter** | Tap filter chip | Filter by Video, Photo, Carousel, Drafts, or Channel | In-place | List/Grid update | Filters library items | Tap `All` | Unselected, Selected |
| **Media Item Tap** | Tap thumbnail/row | Open Media Details Sheet | Media Details Sheet | Compact Bottom Sheet | Shows resolution, codec, source URL, attribution, and contextual `Edit` / `Cut` / `Share` | Swipe down / Back | Loaded, Multi-select mode |
| **Multi-Select Toggle** | Long-press item | Enter batch selection | Batch Action Bar | Floating bar | Allows batch `Create Package`, `Re-export`, `Delete` | Back exits selection | Active, Empty |

---

## 5. Content Package Editor (`ContentPackageEditor.html`)

| Element | Trigger | Action | Destination | Presentation | Expected Result | Back / Dismissal | States |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Carousel Slide Strip** | Drag slide or tap `+ Add` | Reorder slides or append media | In-place / Picker | Inline reorder | Updates slide order (`1`, `2`, `3`) | Undo snackbar | Default, Dragging |
| **Copy Individual Field** | Tap `Copy` on Caption / Tags / Attribution | Copy specific text to clipboard | In-place | Button morph (`Copied`) | Clipboard updated without leaving editor | Auto-resets (`1.2s`) | Default, Copied |
| **Format / Regenerate Chip** | Tap `Format` | Apply channel template or hashtag preset | Template Sheet | Compact Bottom Sheet | Previews formatted caption before applying | Cancel / Back | Idle, Applied |
| **Target Account Pills** | Tap account pill | Toggle target publishing channels | In-place | Toggle pill | Updates readiness indicator | N/A | Selected, Unselected |
| **Copy All Text / Publish Now** | Tap footer pill CTA | Copy full bundle or queue for publishing | Multi-Account Publishing | Push / Tab swap | Copies combined text or opens Publishing queue | Back returns to Editor | Ready, Disabled |

---

## 6. Media Downloader (`MediaDownloader.html`)

| Element | Trigger | Action | Destination | Presentation | Expected Result | Back / Dismissal | States |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **URL Input + Paste Pill** | Tap `Paste` or enter URL | Populate & inspect authorized link | In-place | Preview card loads | Shows media thumbnail, creator attribution, and quality options | Clear `×` resets | Empty, Inspecting, Ready, Unsupported/Private Error |
| **Quality Selector** (`1080p60`, `720p`, `Audio`) | Tap quality pill | Select download stream | In-place | Radio pill group | Updates estimated file size | N/A | Selected, Unavailable |
| **Auto-Import Toggle** | Toggle switch | Automatically send completed downloads to Smart Inbox | In-place | Switch | Marks future downloads for auto-matching | N/A | ON, OFF |
| **Download Queue Item** | Tap `Cancel` or `Retry` | Abort active download or retry failed item | In-place | Progress row update | Updates status cleanly | N/A | Downloading (%), Completed, Failed (Retry), Cancelled |

---

## 7. MediaTools (`MediaTools.html`), Lossless Video Editor (`LosslessVideoEditor.html`), Video Re-export (`VideoReexport.html`)

| Element | Trigger | Action | Destination | Presentation | Expected Result | Back / Dismissal | States |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Toolkit Cards (9)** | Tap tool tile | Launch selected media processor | Video Editor / Re-export / Tool Sheet | Push screen | Opens tool with recent media picker | Back returns to MediaTools | Default, Active badge |
| **Cut Mode Tabs** (`Lossless`, `Smart Cut`, `Precise`) | Tap mode tab | Switch cut engine | In-place | Segmented pill | Explicitly updates re-encode notice & time estimate | N/A | Selected |
| **Keyframe Snap Toggle** | Tap magnet pill | Enable/disable keyframe snapping | In-place | Toggle pill | Snaps trim handles to nearest keyframe | N/A | ON, OFF |
| **Re-export Presets & Sliders** | Tap preset (`TikTok 1080p60`, `Compact 720p`, `Master H.265`) | Configure resolution, FPS, codec | In-place | Preset pills | Updates estimated output size; preserves original file | N/A | Selected, Processing, Done |
| **Export / Save Destinations** | Tap `Save to Library`, `Save to Device`, or `Prepare for Publishing` | Route processed file | Library / Device / Package Editor | Progress Sheet -> Destination | Shows real-time progress + cancel option | Cancel confirms abort | Processing, Success, Error |

---

## 8. Multi-Account Publishing (`MultiAccountPublishing.html`) & Settings (`SettingsManagement.html`)

| Element | Trigger | Action | Destination | Presentation | Expected Result | Back / Dismissal | States |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Account Rail** | Tap account pill | Filter publishing queue | In-place | Horizontal rail | Filters items & shows verification status | Tap `All` | Selected, Unverified |
| **Quick Account Switcher** | Tap `Switcher` | Check platform handoff support | Switcher Bottom Sheet | Compact Bottom Sheet | Shows **Manual Fallback** instructions when TikTok blocks auto-switch | Swipe down / Back | Available, Unavailable, Manual Fallback |
| **Share Media** | Tap `Share Media` | Invoke Android Native Share Sheet | Android OS Share | System Sheet | Moves item to **Awaiting Confirmation** (never auto-published) | OS Back returns | Ready, Awaiting Confirmation |
| **Confirm Published** | Tap `Confirm Published` | Mark item published & log timestamp | History Tab | In-place move | Moves item from Queue to History | Undo (`5s`) | Awaiting, Confirmed |
| **Settings Rows** | Tap setting item | Configure Watched Folders, Rules, Templates, Storage, Backup, Theme, Language, Privacy | Sub-sheet / Picker | Compact Bottom Sheet | Applies and persists workspace rules | Swipe down / Back | Default, Active |
