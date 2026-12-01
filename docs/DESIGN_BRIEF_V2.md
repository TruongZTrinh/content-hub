# V2 design brief

Audience: one person managing a growing local collection daily. Success means quickly finding an item, completing the next action and trusting that data stays local.

A working media studio: plum navigation, large portrait-aware previews, a compact status strip, a library workbench, and a dedicated processing queue.

Account composition: navigation | title + add | wide search + view mode | platform/category filters | dense copyable directory. Content composition: navigation | title + import | status tabs | search/channel/view | portrait-aware media grid. Settings, forms and import review share typography and controls without copying the main composition.

Representative screen: populated account directory / populated content library. Expand only after inspecting its real render. Asset inventory: existing original app icons, local font, Lucide SVG controls, local service symbols; user media only for actual content. Synthetic data for screenshots.

States: structured empty invitation, reserved loading skeleton, recoverable error, pending async control, polite copy/save toast, active filters and selections. Form labels remain visible. Fixed controls reserve space and do not cover keyboard focus. Modal transitions use opacity/transform only; no looping decoration.

Review is self-review (no delegated reviewers authorized). Capture 360/768/1440 widths, light/dark, long content and representative dialogs. Exercise keyboard, reduced motion and primary regression journeys. Native rendered QA remains untested unless a compatible device becomes available.
