# Content Hub — Feature-Screen Matrix & Execution Handoff (`FEATURE_SCREEN_MATRIX.md`)

## Navigation Map (Android 360–412dp)

- **Floating Bottom Dock (Root Destinations):**
  - `Home` → `screens/home/HomeWorkspace.html` (links to `GlobalSearch.html`)
  - `Library` → `screens/library/ContentLibrary.html` (links to `SmartInbox.html` & `SourceFolders.html`)
  - `Quick Actions (+ Bolt)` → Modal Bottom Sheet (`Import`, `Download`, `Scan Folders`, `Create Package`, `Cut Video`, `Re-export`, `More MediaTools`)
  - `Publishing` → `screens/publishing/MultiAccountPublishing.html` (links to `PublishingDetail.html` & `ContentPlanner.html`)
  - `Accounts` → `screens/accounts/AccountsManager.html` (links to `TikTokAccountSwitcher.html` & `SettingsManagement.html`)

---

## Feature-to-Screen Matrix (27 Complete HTML Screens)

| Product Feature | Primary Screen(s) | Supporting Overlay / Sheet |
| :--- | :--- | :--- |
| Creator Command Center & Queues | `HomeWorkspace.html` | Quick Actions Sheet |
| Global Search (Media/Captions/Tools) | `GlobalSearch.html` | Scope Filter Chips |
| Automatic Media & Caption Discovery | `SmartInbox.html` | Conflict Resolution Sheet |
| Authorized Folder Management (SAF) | `SourceFolders.html` | Folder Options / Permission Recovery |
| Media & Package Library | `ContentLibrary.html` | Media Details Sheet, Batch Bar |
| Package Assembly & Readiness | `ContentPackageEditor.html` | Template Picker, Account Picker |
| Bilingual Caption & DOCX/MD Studio | `CaptionStudio.html` | Find & Replace, Saved Collections |
| Authorized Media Downloader | `MediaDownloader.html` | Quality Stream Selector |
| Unified MediaTools Hub | `MediaTools.html` | Tool Input Picker |
| Image & Audio Processing Tools | `ImageAudioTools.html` | Aspect Crop, EXIF Strip, Audio Extract |
| Lossless / Smart / Precise Video Cut | `LosslessVideoEditor.html` | Timestamp Sheet, Fullscreen, Export Config |
| Video Merge & Compatibility Check | `VideoMerge.html` | Re-encode Warning Banner |
| Independent Video Re-export | `VideoReexport.html` | Preset & Codec Controls |
| Compression & Format Conversion | `CompressConvert.html` | Before/After Comparison |
| Media Processing Queue | `ProcessingQueue.html` | Persistent Compact Task Indicator |
| Unified Export & Result Experience | `ExportResult.html` | Open With / Native Share |
| Multi-Account Manager | `AccountsManager.html` | Quick Account Switcher |
| TikTok Quick Account Switcher (5 States) | `TikTokAccountSwitcher.html` | Select, Verify, Permission, Fallback, Cancelled |
| Multi-Account Publishing Queue | `MultiAccountPublishing.html` | Account Filter, History Tab |
| Publishing Detail & Manual Confirmation | `PublishingDetail.html` | Copy Caption, Confirm Posted / Failed |
| Content Planner & Calendar | `ContentPlanner.html` | Quick Schedule Sheet |
| Channel Management & Presets | `ChannelManagement.html` | Create / Edit Channel Sheet |
| Automation Rule Builder | `AutomationBuilder.html` | When → If → Then Rule Switches |
| Backup & Restoration (`.chbackup`) | `BackupRestore.html` | Scope Checkboxes & Restore Picker |
| Settings, Storage & Appearance | `SettingsManagement.html` | Storage/Export, Processing Prefs, Theme/Lang |
| Privacy & Android Permissions | `PrivacyPermissions.html` | SAF Status & Reset Confirmation Dialog |
| Reusable Shared Overlays Catalog | `SharedOverlays.html` | Export Preset, File Picker, Context Menu, Confirm Dialog |

---

## Execution Checklist & Future Extensions

- [x] **Group A — Core Productivity:** Home, Global Search, Smart Inbox, Source Folders, Content Library, Content Package Editor, Caption Studio.
- [x] **Group B — Media Processing:** Media Downloader, MediaTools, Image & Audio Tools, Lossless Cut, Video Merge, Independent Video Re-export, Compression & Conversion, Processing Queue, Export Results.
- [x] **Group C — Publishing:** Accounts Manager, TikTok Quick Account Switcher (all 5 states), Publishing Center, Publishing Detail & Confirmation, Content Planner.
- [x] **Group D — Management & Overlays:** Channel Management, Automation Rule Builder, Backup & Restoration, Settings & Privacy, Shared Overlays Catalog.
- [ ] **Group E — Future Extensions (Explicitly Deferred, Not Current Scope):** AutoClip highlight detection, Auto Montage beat-sync assembly, advanced AI caption assistance, and optional creator monetization.
