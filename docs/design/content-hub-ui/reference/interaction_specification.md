# Content Hub — Complete Interaction Specification (`INTERACTION_SPEC.md`)

Strict implementation matrix for React Native translation across all 26 screens, bottom sheets, dialogs, and overlays (Android 360–412dp).

## Strict Interaction Matrix

| Screen ID | Element ID | Trigger | Action | Destination | Presentation | Expected Result | Error State |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `HomeWorkspace` | `quick-actions-btn` | Tap center FAB | Open Quick Actions sheet | `QuickActionsSheet` | Modal Bottom Sheet (`220ms`) | Displays 7 creator tools & actions | Disabled if modal open |
| `HomeWorkspace` | `resume-hero-btn` | Tap `Resume` | Reopen active timeline | `LosslessVideoEditor` | Push screen | Restores playhead `01:42.08` & segments | Missing file toast |
| `HomeWorkspace` | `status-pill-*` | Tap status card | Open filtered inbox | `SmartInbox` | Tab / Push | Filters to `Ready`, `No Caption`, or `Unclassified` | Empty state illustration |
| `GlobalSearch` | `search-input` | Type query | Filter media, captions, tools | In-place grouped list | Instant filter | Highlights matching files, packages, DOCX snippets | Empty search state |
| `GlobalSearch` | `scope-chip-*` | Tap scope pill | Filter by entity type | In-place list | Instant pill | Scopes results to `All`, `Media`, `Packages`, `Captions`, `Tools` | N/A |
| `SmartInbox` | `scan-btn` | Tap `Scan` | Scan authorized SAF folders | `SmartInbox` | Inline progress banner | Runs filename/folder matching & duplicate check | Permission revoked banner |
| `SmartInbox` | `filter-chip-*` | Tap filter pill | Filter detected items | In-place list | Instant filter | Shows matching items + counts | Empty filter state |
| `SourceFolders` | `add-folder-btn` | Tap `Add Authorized Folder` | Launch Android SAF picker | Android OS Picker | System Picker | Adds folder with channel & recursive rule | Access denied explanation |
| `SourceFolders` | `remove-folder-btn` | Tap `Remove Access` | Revoke folder watch | In-place removal | Confirmation sheet | Removes watch; original files untouched | N/A |
| `ContentLibrary` | `view-toggle` | Tap grid/list icon | Toggle Grid vs List | In-place layout | Instant swap | Switches 2-col grid & 1-col detail list | N/A |
| `ContentLibrary` | `open-detail` | Tap media card | Inspect asset metadata | `MediaDetailsSheet` | Compact Bottom Sheet | Shows codec, attribution, `Cut` / `Re-export` / `Package` | External file missing |
| `ContentPackageEditor` | `copy-all-btn` | Tap `Copy All Text` | Copy caption + tags + attribution | Clipboard | Toast / Label morph | Copies formatted bundle (`Copied All!`) | Empty caption warning |
| `ContentPackageEditor` | `publish-now-btn` | Tap `Publish Now` | Queue package for publishing | `MultiAccountPublishing` | Push / Tab swap | Marks package `Ready` in target account queue | Missing media blocks CTA |
| `CaptionStudio` | `lang-tab-*` | Tap `Tiếng Việt` / `English` | Switch caption variant | In-place editor | Segmented pill | Loads selected language variant & char count | Over-limit warning badge |
| `CaptionStudio` | `import-doc-btn` | Tap `Import DOCX/MD` | Parse local document | Android File Picker | System Picker | Extracts caption, hashtags & attribution | Unsupported format error |
| `MediaDownloader` | `download-btn` | Tap `Download & Import` | Fetch authorized stream | `DownloadQueue` | Inline progress row | Downloads selected quality & auto-imports to Inbox | Network / Restricted error |
| `MediaTools` | `tool-card-*` | Tap any tool tile | Open unified media processor | Target Tool Screen | Push screen | Opens tool with `Select Input -> Configure -> Process` | Missing storage permission |
| `ImageAudioTools` | `tab-image` / `tab-audio` | Tap segmented tab | Switch Image vs Audio tools | In-place panel | Segmented pill | Shows Crop/EXIF tools or Audio Extract/Normalize | Missing input file |
| `LosslessVideoEditor` | `mode-tab-*` | Tap `Lossless` / `Smart Cut` / `Precise` | Switch cut engine | In-place banner | Segmented pill | Updates compatibility notice (never guarantees zero re-encode unless keyframes align) | Non-keyframe warning |
| `LosslessVideoEditor` | `edit-in-btn` / `edit-out-btn` | Tap `In` / `Out` timestamp | Open precise timestamp editor | `TimestampEditorSheet` | Modal Bottom Sheet | Adjusts `MM:SS.ms` (`±100ms`) & snaps to keyframe | Invalid range clamp |
| `LosslessVideoEditor` | `open-fullscreen` | Tap fullscreen icon | Open full-screen preview | `FullscreenPreview` | Full-bleed Overlay | Plays/scrubs video at full width with exit control | N/A |
| `LosslessVideoEditor` | `open-export-sheet` | Tap `Export Cut` | Open export configuration | `ExportConfigSheet` | Modal Bottom Sheet | Selects destination, container, & `Export File` / `Export & Package` | Disk space warning |
| `VideoMerge` | `merge-btn` | Tap `Merge 3 Clips` | Merge ordered clips | `ExportResult` | Progress -> Result | Merges losslessly or re-encodes if mismatched | Codec mismatch notice |
| `VideoReexport` | `preset-btn-*` | Tap quality preset | Set resolution, FPS, codec | In-place params | Preset pills | Updates target params; preserves original | Disk space warning |
| `CompressConvert` | `start-compress-btn` | Tap `Start Compression` | Queue compression job | `ProcessingQueue` | Push screen | Compresses & converts container | Insufficient storage |
| `ProcessingQueue` | `cancel-task-btn` | Tap `Cancel Task` | Abort active FFmpeg job | In-place | Confirm / Cancel | Stops job cleanly; cleans temp output | Retry button on failure |
| `ExportResult` | `save-device-btn` | Tap `Save to Device` | Export to Android Gallery | OS MediaStore | Non-blocking toast | Saves copy while preserving original input | Write permission prompt |
| `MultiAccountPublishing` | `confirm-pub-btn` | Tap `Confirm Published` | Mark shared item published | `History` tab | In-place move | Moves to History with timestamp (never auto-marked) | Undo snackbar (`5s`) |
| `PublishingDetail` | `copy-caption-btn` | Tap `Copy` | Copy bilingual caption | Clipboard | Label morph (`Copied`) | Copies caption & hashtags before TikTok launch | Empty caption warning |
| `PublishingDetail` | `confirm-pub-btn` | Tap `Confirm Posted` | Confirm manual publication | In-place banner | Confirmation banner | Marks package published & archives to History | Undo / Mark Failed |
| `AccountsManager` | `open-switcher` | Tap `Switch` | Open TikTok Switcher | `TikTokAccountSwitcher` | Push / Bottom Sheet | Launches account switcher flow | Automation unavailable |
| `TikTokAccountSwitcher` | `state-tab` | Select switcher state | Preview/execute switch state | In-place state panel | Segmented pill | Handles `Select`, `Verify`, `Permission`, `Fallback`, `Cancelled` | Manual fallback guide |
| `ContentPlanner` | `cal-view-tab` | Tap `Week` / `Month` | Switch planner range | In-place calendar | Segmented pill | Displays planned items & missed reminders | N/A |
| `ChannelManagement` | `open-new-channel` | Tap `New` or `Tune` | Open channel preset sheet | `ChannelPresetSheet` | Modal Bottom Sheet | Edits channel name, export preset & hashtag pool | Duplicate channel name |
| `AutomationBuilder` | `rule-switch` | Toggle rule switch | Enable/disable on-demand rule | In-place toggle | Switch (`100ms`) | Applies rule during next scan/import/download | N/A |
| `BackupRestore` | `create-backup-btn` | Tap `Create Backup Bundle` | Export `.chbackup` | Android SAF Save | Progress -> Toast | Exports metadata/rules (never media or passwords) | Storage write error |
| `SettingsManagement` | `open-storage-sheet` | Tap `Storage & Export` | Open storage & SAF sheet | `StorageExportSheet` | Modal Bottom Sheet | Changes export folder or clears temp cache | Write error toast |
| `SettingsManagement` | `open-prefs-sheet` | Tap `Processing Preferences` | Open processing prefs sheet | `ProcessingPrefsSheet` | Modal Bottom Sheet | Toggles `Prefer Lossless` & `Preserve Originals` | N/A |
| `SettingsManagement` | `open-appearance-sheet` | Tap `Appearance` / `Language` | Open theme & language sheet | `AppearanceLangSheet` | Modal Bottom Sheet | Switches `System`/`Light`/`Dark` & `EN`/`Tiếng Việt` | N/A |
| `PrivacyPermissions` | `open-revoke-dialog` | Tap `Reset Folder Permissions` | Confirm SAF reset | `RevokeConfirmDialog` | Centered Dialog | Revokes scoped SAF access; media files untouched | Re-grant prompt |
| `SharedOverlays` | `overlay-preview` | Inspect shared sheets | Render reusable sheet specs | In-place showcase | Bottom Sheet / Dialog | Defines Export Preset, File Picker, Context Menu, Confirm Dialog | N/A |
