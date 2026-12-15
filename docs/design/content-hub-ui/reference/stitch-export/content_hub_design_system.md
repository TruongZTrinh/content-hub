---
name: "Content Hub — TPT Design System"
description: "Elevated mobile creator workspace design system featuring signature teal-to-emerald gradients, floating dock navigation, tonal depth without heavy borders, and Be Vietnam Pro + JetBrains Mono typography."
---

## Overview

Content Hub (developed by TPT) is an intelligent Android creator productivity workspace unifying media retrieval, smart inbox organization, lossless video editing, re-exporting, and multi-account publishing. The visual language pairs **tactile native mobile craft** (floating dock navigation, pill CTAs, subtle ambient shadows, media-first thumbnails) with **technical creator precision** (keyframe timelines, monospace timecodes, compact Linear-style queues).

- **Audience:** Mobile-first content creators, gameplay clippers, and multi-channel social managers operating in Vietnamese and English.
- **Personality:** Crisp, tactile, high-density without clutter, and unmistakably a modern media workstation—never an administrative dashboard.
- **Theme Support:** Full dual-polarity system with a soft mint-tinted light canvas (`#F5FAF8`) and a deep slate-emerald dark canvas (`#0F1413`) with elevated surface tiers.

## Colors

The palette anchors on **Signature Teal** (`#00685F` light / `#6BD8CB` dark) and **Deep Emerald** (`#1B6B51` light / `#8BD6B6` dark), enriched with **selective teal-to-emerald gradients** (`from-light-primary to-light-secondary`) on primary hero actions, active Quick Actions FAB, and keyframe timeline highlights. **Terracotta** (`#924628` light / `#FFB59A` dark) marks missing-caption alerts, cut segments, and confirmation states.

```yaml
colors:
  success: "#15803D"
  warning: "#B45309"
  info: "#0E7490"
  light:
    primary: "#00685F"
    on-primary: "#FFFFFF"
    primary-container: "#008378"
    on-primary-container: "#F4FFFC"
    secondary: "#1B6B51"
    on-secondary: "#FFFFFF"
    secondary-container: "#A6F2D1"
    on-secondary-container: "#237157"
    tertiary: "#924628"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#B05E3D"
    on-tertiary-container: "#FFFBFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F5FAF8"
    on-background: "#171D1C"
    surface: "#F5FAF8"
    surface-dim: "#D6DBD9"
    surface-bright: "#F5FAF8"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F0F5F2"
    surface-container: "#EAEFED"
    surface-container-high: "#E4E9E7"
    surface-container-highest: "#DEE4E1"
    on-surface: "#171D1C"
    surface-variant: "#D8E5E2"
    on-surface-variant: "#3D4947"
    outline: "#6D7A77"
    outline-variant: "#BCC9C6"
    inverse-surface: "#2C3130"
    inverse-on-surface: "#EDF2F0"
    inverse-primary: "#6BD8CB"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#6BD8CB"
    on-primary: "#003732"
    primary-container: "#29A195"
    on-primary-container: "#00211D"
    secondary: "#8BD6B6"
    on-secondary: "#003828"
    secondary-container: "#005C43"
    on-secondary-container: "#87D2B2"
    tertiary: "#FFB59A"
    on-tertiary: "#591C02"
    tertiary-container: "#D27956"
    on-tertiary-container: "#390E00"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#0F1413"
    on-background: "#DEE4E1"
    surface: "#0F1413"
    surface-dim: "#0F1413"
    surface-bright: "#353A39"
    surface-container-lowest: "#0A0F0E"
    surface-container-low: "#171D1C"
    surface-container: "#1B2120"
    surface-container-high: "#262B2A"
    surface-container-highest: "#303635"
    on-surface: "#DEE4E1"
    surface-variant: "#3D4947"
    on-surface-variant: "#BCC9C6"
    outline: "#879391"
    outline-variant: "#3D4947"
    inverse-surface: "#DEE4E1"
    inverse-on-surface: "#2C3130"
    inverse-primary: "#006A61"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

**Be Vietnam Pro** provides refined geometric proportions and native Vietnamese diacritic balance across headings and compact UI copy, paired with **JetBrains Mono** (`tabular-nums`) for timecodes, bitrates, codecs, and file sizes.

```yaml
typography:
  display-lg:
    fontFamily: "Be Vietnam Pro"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Be Vietnam Pro"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.3px
  headline-lg:
    fontFamily: "Be Vietnam Pro"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Be Vietnam Pro"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: -0.1px
  title-lg:
    fontFamily: "Be Vietnam Pro"
    fontSize: 17px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  title-md:
    fontFamily: "Be Vietnam Pro"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  title-sm:
    fontFamily: "Be Vietnam Pro"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Be Vietnam Pro"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Be Vietnam Pro"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  body-sm:
    fontFamily: "Be Vietnam Pro"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Be Vietnam Pro"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Be Vietnam Pro"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Be Vietnam Pro"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.1px
```

## Layout & Spacing

Android-first for **360dp–412dp** viewports (`390px` reference frame) on a `4px` base grid:
- **Floating Bottom Dock:** Detached `mx-3 mb-3` floating pill navigation (`rounded-xl`) with subtle ambient shadow (`shadow-lg`), 4 root destinations (`Home`, `Library`, `Publishing`, `Accounts`), and a central elevated gradient **Quick Actions** button.
- **Borderless Tonal Grouping:** Prefer tonal surface contrast (`surface-container-lowest` on `surface`) and soft `shadow-sm` over repetitive `1px` borders. Reserve hairline dividers only for grouped list rows.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 24px
  page-margin: 16px
```

## Elevation & Depth

Content Hub uses **tonal surface layering paired with purposeful ambient shadows**:
- Primary cards sit on `surface-container-lowest` (light) or `surface-container-low` (dark) with soft `shadow-sm` instead of heavy borders.
- Floating bottom navigation dock, active Quick Actions FAB, and modal bottom sheets use `shadow-lg` with clean surface separation.
- Selective teal-to-emerald gradients highlight primary CTAs, active workspace focus cards, and keyframe timeline ranges.

## Shapes

Refined mobile-native radii:
- `sm` (`8px`): Compact status pills, codec badges, timeline segments.
- `DEFAULT` (`12px`): Input fields, filter pills, thumbnail frames.
- `md` (`16px`): Media cards, grouped list containers, tool tiles.
- `lg` (`20px`): Bottom sheets, preview players.
- `xl` (`28px`): Floating bottom navigation dock.
- `full` (`9999px`): Primary/secondary pill buttons, avatars, central Quick Actions FAB.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 28px
  full: 9999px
```

## Motion & Micro-interaction

Tactile spring-like responsiveness: interactive presses scale smoothly (`active:scale-95` over `100ms`), active tab pills glide cleanly, and bottom sheets decelerate over `220ms`. Respects `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, creator-fluent, and honest. Explicitly communicates re-encode requirements, platform account-switching fallbacks, and manual publication confirmation.
- **Bilingual Support:** English and Vietnamese UI copy with crisp diacritic legibility.

## Components

The reusable component kit lives in `components/`:
- `components/button.html` — Pill primary gradient, secondary tonal, icon, and with-icon buttons
- `components/card.html` — Elevated shadowless-border media cards, action cards, and interactive tool tiles
- `components/chip.html` — Filter pills, removable hashtag chips, and copy chips
- `components/tabs.html` — Segmented pill tabs and icon-led underline tabs
- `components/typography.html` — Be Vietnam Pro & JetBrains Mono type specimens
