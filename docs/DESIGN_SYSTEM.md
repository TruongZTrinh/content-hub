# Content Hub design brief

## Audience and primary task

A person managing prepared videos and captions for several social channels. The primary task is import → review → prepare → share → confirm.

## Composition decision

Considered an overview-led analytics layout and an action-led directory/library. Chosen: persistent desktop navigation, a quiet utility header and media-first cards with caption and channel state. Metrics and charts would delay the primary task and are omitted. On phones, navigation becomes a bottom bar with overflow under More. Native uses thumb-friendly category controls and sheets.

## Tokens

Accent #0f766e; background #f6f8fb; surface #ffffff; ink #152238; secondary text #526378; border #dde4ee. Dark surfaces #111923 / #1b2634, text #edf3fb, muted #b0bfd0. Dark accent uses a lighter tone for readable text.

Web typeface: locally packaged Manrope Variable. Native: platform system font with system scaling. Web heading 30 px, section 21 px, body 14–16 px. Spacing follows 4/8 px increments. Cards 16–18 px radii; fields/buttons 9–12 px; dialogs 20 px.

## Interaction

Visible focus rings; semantic controls; labelled fields and icon buttons; Radix focus-managed dialogs; escape/cancel routes; inline errors; live confirmation feedback. Destructive actions require confirmation. Color status is accompanied by text. Web transitions name background/transform; reduced motion disables animation. Native controls are at least 44–48 points high.

Widths: 360, 768 and 1440 CSS px are browser QA targets. Two columns at medium widths, one on phones, three/four on desktop. Long user data must wrap. Lists use content-visibility on web and FlatList on native.

## Assets

App marks are original SVG code. Media thumbnails come from imported user-selected files. Synthetic examples are explicitly labelled and never presented as real imported videos. No remote font or image requests.

## Review

Applied Premium UI/UX Engineering, UI/UX Pro Max and Frontend Design. UI/UX Pro Max broad queries returned marketing-oriented suggestions; those patterns were rejected after checking their fit against the directory/library workflow. The useful flat-interface, spacing, keyboard and contrast guidance was retained. Web Interface Guidelines informed self-review. Native rendered QA remains device-dependent.


## V2 update (2026-12-01)

See [V2 implementation report](IMPLEMENTATION_REPORT_V2.md), [upgrade plan](UPGRADE_PLAN_V2.md), and [current validation](VALIDATION_V2.md). V2 retains local storage and app identities, migrates validated V1 payloads to schemaVersion 2, and adds the product-specific workbenches and workflows described in the report. Existing V1 evidence above is historical; do not confuse it with V2 release verification.
