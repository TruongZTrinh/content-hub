# App UI requirements

Applies to mobile and web. Follow the workspace and repository AGENTS.md files and docs/DESIGN_SYSTEM.md.

- Reuse themed controls for application-owned menus and sheets. Alert.alert is for important confirmations, not routine export/file menus. Leave actual Android/iOS file pickers, permission prompts and Open with/share choosers to the OS.
- On mobile, use a compact bottom sheet with a clear title, a bounded filename, leading action icons, readable sentence-case labels, generous rows and an obvious dismiss control. Handle backdrop dismissal and Android Back; keep assistive-technology focus inside the open sheet and restore focus on dismissal.
- Labels must identify the save destination. Use Save to library for app storage and Save to device for a user-selected folder. Preserve originals and distinguish library/device success states.
- Use 48-point touch targets, safe-area padding, flexible text layouts, theme tokens and pressed/disabled states. No raw job-state strings, uppercase action stacks, repeated instructions or overflowing filenames.
- Verify at 320, 390 and 412 px with long filenames and light/dark themes. Exercise opening, dismissal, busy state, picker cancellation, success and failure. Keep screenshot evidence; report native device limitations honestly.

## Mobile library and studio baseline

- Home follows `docs/design/stitch-export/home_creator_workspace/code.html` for section order, 16-point gutters, 20-point section spacing, 128-point hero, compact status tiles, 64-point upcoming preview, grouped account queues and three compact tool tiles. Keep source Inbox and account queue navigation functional. Reference timestamps and counts must come from records. Do not substitute large buttons or extra status copy when converting the HTML.

- Keep the Stitch grid cards compact: the preview fills the card width, with a single-line title, attribution and a small trailing status pill below it. Show time and resolution badges only when backed by media metadata. Grid items expose file actions in Details. Compact list rows retain direct share and trash controls.

- Keep AdBanner at the ends of Library and Queue, with a bounded slot and separation from interactive rows/navigation. Hide it for selection, dialogs/editing and toast/progress/error overlays. No ads may cover preview, share/delete controls or save bars. Ad failures must not block local workflows. Follow the consent, privacy and test-mode requirements in docs/ADMOB_ANDROID.md.

- Reuse AppToast/useAppToast from app-toast.tsx in library and modal screens; do not create per-screen success labels or ad hoc timers. Position feedback above measured navigation/action bars. Never insert notification text into header flow or shift controls. Translate short routine notices, bound transient text, auto-dismiss success/info using accessibility timeout support and renew identical notices correctly. Error/progress notices persist until dismissed or replaced; field validation stays beside Save. Only one toast is shown per screen.

- Each compact library row exposes separate share and trash icons in a narrow action column, with at least 48-point targets and filename-specific accessible labels. Trash requests the existing deletion confirmation; it never deletes immediately. Disable actions during operations. In selection mode, show the checkbox and use the pinned batch-delete bar rather than competing per-item trash actions.

- Publishing uses a compact segmented status selector, accessible checkbox channel rows and a readable scheduling summary. Date/time entry opens a themed picker with useful shortcuts, numeric time input and validation; never require users to type an ISO timestamp or read a hardcoded example date. Picker changes apply only on confirmation; cancellation preserves the existing schedule. Keep reminder/manual-publishing semantics explicit and concise. Put caption utilities in their own optional section.

- Content Details opens with preview, title and caption. Put optional organization/credit fields, publishing/scheduling, and file tools into collapsed, labelled sections. Keep header/close and Save changes outside the scrolling body; validation failures must remain visible beside Save. Preserve all fields and user edits when sections collapse. Keep a photo preview visible when photo ordering tools are collapsed.

- Keep simple filters content-height in a themed bottom sheet; do not reuse the full-screen editing Sheet for them. Show the underlying library, cap long lists with scrolling, and keep apply/reset controls outside that scroll area. Empty channel lists show No channels added and no meaningless selector. Test zero, few and many channels, reset, selected states and dismissal.

- Library opens in the approved Stitch two-column grid, with a top-bar grid/list toggle, search beside Inbox and category pills. Keep status/channel filters and explicit selection in the filter sheet; Import and Media Studio remain in Quick Actions. Grid previews are 112px high and an odd final item keeps its column width. List mode stays compact: approximately 76px thumbnails, two-line titles, short metadata and 48-point share/selection actions. Allow rows to grow for system text scaling. Do not restore full-width previews, caption paragraphs or button stacks in every row.
- Tap thumbnail/title to open Details; keep full video controls, editing and copy-only caption actions there. Copy current edited caption text. Sharing without a caption must not clear the clipboard or claim a caption was copied.
- Processed exports show a readable name and Processed video label, quality and size. Avoid raw remux/compact/compatible suffixes and draft/unclassified/missing-caption clutter on processed rows. Preserve useful state/channel information on normal imported items.
- Generate thumbnails for new exports and recover missing previews for existing videos. A failed decoder must leave a usable tap-to-open fallback. Use managed paths for persistent copies and clean up partial writes or failed saves.
- Preserve the compact studio and destination-specific labels: Export video, Save to library, Save to device, Open with, In library and Saved to device. Filenames use ContentHub_ without duplicating the prefix. OS choosers stay native; ordinary action selection uses the themed file sheet.
- Keep long-press and explicit selection controls, an always-visible selection/delete bar, localized destructive confirmation and a cancel route. Never delete on long-press alone. Preserve originals and shared media references; cleanup follows a successful metadata commit.
- Recheck ordinary imports, processed legacy items, thumbnail failure, empty captions, repeated saves, multi-selection and shared-file deletion when modifying these components. See repository AGENTS.md and docs/DEVELOPMENT_PROGRESS.md for implementation and validation history.
