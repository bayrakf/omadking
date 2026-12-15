---
name: "OMADCoach"
description: "Swiss railway timetable precision (SBB Fahrplan-Taktik) for One Meal A Day fasting and evening strength training."
colors:
  station-paper: "#F7F6EC"
  platform-card: "#FFFFFF"
  timetable-elevated: "#ECEAE2"
  track-well: "#E6E3DA"
  midnight-rail: "#14191F"
  ink-primary: "#141619"
  ink-secondary: "#434850"
  ink-muted: "#5E646E"
  day-rail-ink-dim: "#DCE0D8"
  tunnel-slate: "#080B10"
  night-platform: "#161E29"
  night-elevated: "#222D3D"
  night-well: "#1C2533"
  night-rail: "#203048"
  rail-chalk: "#F4F3EE"
  night-ink-dim: "#B2B8C2"
  night-ink-muted: "#99A3B2"
  night-rail-ink-dim: "#C9D3DF"
  on-cobalt-dark: "#0B1016"
  track-cobalt: "#1B5E99"
  track-cobalt-deep: "#144875"
  track-cobalt-bright: "#4D9BE6"
  track-cobalt-mid: "#3178B8"
  signal-red: "#D92B1E"
  signal-red-bright: "#F04438"
  clearance-green: "#1F7A4D"
  clearance-green-bright: "#36B37E"
  metabolic-amber: "#B4690E"
  metabolic-amber-bright: "#E5A024"
  hydration-cyan: "#0E7490"
  hydration-cyan-bright: "#38BDF8"
  biometric-indigo: "#2C4D8C"
  biometric-indigo-bright: "#7C96E8"
typography:
  display:
    fontFamily: "'Archivo-Bold', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "40px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-1.1px"
    fontFeature: "'tnum' 1"
  headline:
    fontFamily: "'Archivo-Bold', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.6px"
  title:
    fontFamily: "'Archivo-SemiBold', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.23
    letterSpacing: "-0.35px"
  heading:
    fontFamily: "'Archivo-SemiBold', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.29
    letterSpacing: "-0.2px"
  body:
    fontFamily: "'HankenGrotesk-Regular', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.47
    letterSpacing: "0em"
  small:
    fontFamily: "'HankenGrotesk-Regular', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.38
    letterSpacing: "0em"
  label:
    fontFamily: "'HankenGrotesk-SemiBold', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: "0.2px"
  clock:
    fontFamily: "'JetBrainsMono-Medium', ui-monospace, SFMono-Regular, monospace"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.38
    letterSpacing: "0em"
    fontFeature: "'tnum' 1"
rounded:
  xs: "2px"
  sm: "3px"
  md: "4px"
  lg: "6px"
  xl: "8px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  base: "16px"
  lg: "20px"
  xl: "24px"
  xxl: "32px"
  section: "40px"
  hero: "48px"
components:
  departure-board:
    backgroundColor: "{colors.midnight-rail}"
    textColor: "{colors.rail-chalk}"
    rounded: "{rounded.lg}"
    padding: "16px"
  now-cut-rule:
    backgroundColor: "{colors.signal-red}"
    textColor: "{colors.platform-card}"
    typography: "{typography.clock}"
    rounded: "{rounded.xs}"
    padding: "2px 6px"
  day-band:
    backgroundColor: "{colors.midnight-rail}"
    textColor: "{colors.rail-chalk}"
    rounded: "{rounded.sm}"
    height: "34px"
  proportion-bar:
    backgroundColor: "{colors.track-well}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.xs}"
    height: "8px"
  button-primary:
    backgroundColor: "{colors.track-cobalt}"
    textColor: "{colors.platform-card}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "12px 18px"
    height: "48px"
  button-ember:
    backgroundColor: "{colors.signal-red}"
    textColor: "{colors.platform-card}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "12px 18px"
    height: "48px"
  button-secondary:
    backgroundColor: "{colors.timetable-elevated}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "12px 18px"
    height: "48px"
  card-surface:
    backgroundColor: "{colors.platform-card}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: "16px"
  segmented-control:
    backgroundColor: "{colors.track-well}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "3px"
    height: "50px"
  chip:
    backgroundColor: "{colors.timetable-elevated}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "10px 14px"
    height: "44px"
  input-field:
    backgroundColor: "{colors.track-well}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: "46px"
---

# Design System: OMADCoach

## Overview

**Creative North Star: "SBB Fahrplan-Taktik"**

OMADCoach treats fasting, evening strength training, and the single daily meal as an interlocking Swiss railway departure timetable (`Fahrtplan`) timed to the minute. Rather than decorative health rings or generic fitness dashboards, every operational surface reads like a calibrated station schedule: compact, high-contrast, deterministic, and scannable in under two seconds.

The system operates across dual-polarity chromatic shells—Daylight Bahnsteig warm schedule stock (`#F7F6EC`) and Night Express tunnel slate (`#080B10`)—both anchored by a committed dark railway departure board (`#14191F` in light mode, `#203048` in dark mode). Hairline ink dividers, condensed Archivo headings, and tabular-aligned Hanken Grotesk and JetBrains Mono readouts establish clarity without visual noise.

Confirmed rejections include Apple-Health pastel concentric dials, floating SaaS bento grids, translucent capsule tab bars, forced all-caps eyebrow clutter, square tinted icon badges, and entrance stagger animations. On adaptive iOS, Android, and web targets, controls preserve native `44px`+ touch geometry, `16px` minimum web inputs, and zero-`gap` flex layouts.

**Key Characteristics:**
- Dual-polarity station-paper light (`#F7F6EC`) and tunnel-slate dark (`#080B10`) surfaces topped by an anchored dark departure header (`#14191F` / `#203048`).
- Strict `tabular-nums` alignment across every clock timestamp, countdown, calorie budget, macro gram, and workout set tally.
- Rationed Signal Red (`#D92B1E` / `#F04438`) reserved exclusively for the live `NOW` clock cut, open eating window, active landing badge, primary conversion action, and overrun warnings.
- Crisp `2px`–`6px` architectural corners and `1px` hairline divisions instead of blurred drop shadows or pill-shaped chrome.
- Mobile-first `500px` single-column rhythm (`680px` wide container, `960px` two-column breakpoint) with a docked edge-to-edge 5-tab bar in normal flex flow.

## Colors

A disciplined Swiss transit palette combining warm daylight schedule paper and deep tunnel slate with high-contrast functional signals for fasting, training, hydration, and metabolic states.

### Primary
- **Track Cobalt** (`#1B5E99` light / `#4D9BE6` dark; deep `#144875` / mid `#3178B8`): Primary navigation indicator, focus rings, default CTA buttons, active fasting track, and ketosis phase marker.
- **Signal Red** (`#D92B1E` light / `#F04438` dark): Live `NowCutRule` clock line and timestamp badge, open OMAD eating window, landing `17:20 NOW` block and hero CTA, fat-burn phase, and calorie overrun or error notices.

### Secondary
- **Clearance Green** (`#1F7A4D` light / `#36B37E` dark): Completed fasts, ticked timetable stops, logged workouts, adherence targets met, and deep-fast phase.
- **Metabolic Amber** (`#B4690E` light / `#E5A024` dark): Energy-readiness cautions, metabolic adjustments, warning notices, and early sugar-drop phase.
- **Hydration Cyan** (`#0E7490` light / `#38BDF8` dark): Water intake progress, electrolyte tracking, and autophagy phase.
- **Biometric Indigo** (`#2C4D8C` light / `#7C96E8` dark): Weight trends, body-composition metrics, and recovery/energy telemetry.

### Neutral
- **Daylight Bahnsteig Surfaces**: Station Paper (`#F7F6EC`) root canvas, Platform Card (`#FFFFFF`) elevated cards and tab bar, Timetable Elevated (`#ECEAE2`) secondary buttons and unselected chips, Track Well (`#E6E3DA`) progress tracks, input fields, and segmented tracks, and Midnight Rail (`#14191F`) committed departure board header.
- **Daylight Bahnsteig Ink & Rules**: Ink Primary (`#141619`), Ink Secondary (`#434850`), Ink Muted (`#5E646E`), Day Rail Ink Dim (`#DCE0D8`), plus translucent ink hairline dividers (`rgba(20, 25, 31, 0.14)` subtle and `rgba(20, 25, 31, 0.28)` strong).
- **Night Express Surfaces**: Tunnel Slate (`#080B10`) root canvas, Night Platform (`#161E29`) cards and tab bar, Night Elevated (`#222D3D`) secondary buttons and active segments, Night Well (`#1C2533`) tracks and input fields, and Night Rail (`#203048`) dark departure board header.
- **Night Express Ink & Rules**: Rail Chalk (`#F4F3EE`) primary text and header foreground, Night Ink Dim (`#B2B8C2`), Night Ink Muted (`#99A3B2`), Night Rail Ink Dim (`#C9D3DF`), On-Cobalt Dark (`#0B1016`), and chalk hairline dividers (`rgba(244, 243, 238, 0.17)` subtle and `rgba(244, 243, 238, 0.30)` strong).

### Named Rules
**The Rationed Signal Red Rule.** Signal Red (`#D92B1E` light / `#F04438` dark) is strictly rationed for the live clock cut, open eating-window urgency, landing primary actions, and overrun/error states—never decorative accents or routine category badges.

**The Committed Railway Header Rule.** Primary countdowns and daily status live inside a dark departure rail (`#14191F` light / `#203048` dark) set in Rail Chalk (`#F4F3EE`) so critical timing stays readable regardless of canvas polarity.

## Typography

**Display Font:** Archivo (`Archivo-Bold` 700, `Archivo-SemiBold` 600) with `-apple-system, BlinkMacSystemFont, sans-serif` fallback
**Body Font:** Hanken Grotesk (`HankenGrotesk-Regular` 400, `HankenGrotesk-Medium` 500, `HankenGrotesk-SemiBold` 600) with platform `System` / `-apple-system, BlinkMacSystemFont, sans-serif` fallback
**Label/Mono Font:** JetBrains Mono (`JetBrainsMono-Medium` 500) with `ui-monospace, SFMono-Regular, monospace` fallback

**Character:** Compact Swiss transit typography pairing high-impact, tight-tracked Archivo headlines with warm, readable Hanken Grotesk prose and crisp JetBrains Mono timetable timestamps.

### Hierarchy
- **Display** (`700`, `40px`, `line-height: 1.1` / `44px`, `letter-spacing: -1.1px`, `tabular-nums`): Departure countdown digits in the dark hero board and primary focal telemetry.
- **Headline** (`700`, `28px`, `line-height: 1.18` / `33px`, `letter-spacing: -0.6px`): Top-level `PageHeader` screen titles.
- **Title** (`600`, `22px`, `line-height: 1.23` / `27px`, `letter-spacing: -0.35px`): `Stat` metric readouts and modal/section titles.
- **Heading** (`600`, `17px`, `line-height: 1.29` / `22px`, `letter-spacing: -0.2px`): Card section headers and empty-state titles.
- **Body** (`400` / `500`, `15px`, `line-height: 1.47` / `22px`): Primary prose, descriptions, and `NavRow` labels (`bodyMedium` uses `500`, `subheading` uses `600` at `20px` line-height).
- **Small** (`400`, `13px`, `line-height: 1.38` / `18px`): Supporting cues, subtitles, and legend labels.
- **Label** (`600`, `12px`, `line-height: 1.33` / `16px`, `letter-spacing: 0.2px`): Natural sentence-case section labels (`Eyebrow`) and chart axis metadata.
- **Clock** (`500`, `13px`, `line-height: 1.38` / `18px`, `tabular-nums`): Timetable stop hours, `DayBand` hour ticks (`00`, `06`, `12`, `18`, `24`), `NowCutRule` timestamps, and landing gutter times.

### Named Rules
**The Tabular Numerals Rule.** Every countdown, clock time, calorie figure, macro gram, and workout tally sets `font-variant-numeric: tabular-nums` so live numbers never shift horizontally.

**The Natural Sentence-Case Rule.** Section labels, card headers, and navigation items use natural sentence case (`letter-spacing: 0.2px`) rather than forced all-caps monospace headers.

## Layout

OMADCoach is built mobile-first around a `390x844` viewport (`MaxContentWidth: 500px`) with `16px` (`base`) horizontal gutters and explicit vertical rhythm (`Space` steps: `4px`, `8px`, `12px`, `16px`, `20px`, `24px`, `32px`, `40px`, `48px`). On wider tablets and desktops (`>=960px` via `Breakpoint.wide`), `Screen` expands to `680px` (`MaxWideWidth`) and `Columns` splits stacked cards evenly into two equal-flex columns.

The `landing.tsx` showcase adapts the Swiss timetable split directly: on mobile, a `28%` left monospace clock gutter sits beside a `72%` editorial headline and 4-row hairline spec matrix, separated by continuous ink rules (`1px`–`2px`); on desktop (`>=900px`), the clock rail holds `25%` width inside a `760px`–`900px` hero shell with a full-width docked Signal Red CTA.

Across the five working tabs (`Today`, `Plan`, `Progress`, `Shop`, `You`), navigation sits in a docked `52px`-tall edge-to-edge bottom bar inside normal flex flow (`TabBarClearance: 24px` bottom scroll padding) so no content card is ever occluded.

### Named Rules
**The Explicit Margin Rhythm Rule.** All flex rows and stacks separate children using explicit `marginTop`, `marginRight`, or `marginHorizontal` tokens—never `gap`, `rowGap`, or `columnGap`—to prevent React Native Web layout crashes.

## Elevation & Depth

OMADCoach is **flat-by-default**. Timetable cards, departure boards, and list rows sit directly on the station-paper or tunnel-slate ground, communicating hierarchy through polarity contrast and `1px` / `Hairline` ink borders rather than soft drop shadows.

### Shadow Vocabulary
- **Card (`none`)**: Default resting state for all `Card`, `DepartureBoard`, and `NavRow` containers.
- **Lifted (`box-shadow: 0 4px 16px rgba(14, 17, 21, 0.18)` web; `shadowOpacity: 0.14`, `shadowRadius: 8`, `elevation: 3` native)**: Reserved strictly for transient elevated overlays or popovers, never applied to resting timetable surfaces.

### Named Rules
**The Hairline Separation Rule.** Visual boundaries between adjacent timetable stops, matrix rows, and surfaces rely on crisp `1px` / `Hairline` borders rather than blurred shadow halos.

**The Zero-Stagger Entry Rule.** Screens mount immediately without entrance fade delays (`stagger: 0`); transitions stay fast (`100ms`–`160ms`) and interactive presses respond with `scale(0.97)`–`0.98` and `0.78` opacity, collapsing to instant state swaps under `prefers-reduced-motion`.

## Shapes

Every surface carries crisp, low-radius Swiss schedule geometry:
- **Micro Indicators & Track Cutouts (`2px` / `xs`)**: `NowCutRule` badge, `DepartureBoard` status square, `ProportionBar` shell and legend swatches, progress bar tracks, and `landing.tsx` primary CTA plate.
- **Timetable Strips & Chips (`3px` / `sm`)**: `DayBand` 24-hour strip, `Chip` filters, active `SegmentedControl` tab thumb, and inline timetable tick buttons.
- **Controls & Inputs (`4px` / `md`)**: Standard `Button` variants, `TextInput` fields, `SegmentedControl` outer track, `NavRow` items, and `Notice` banners.
- **Containers (`6px` / `lg`)**: `Card` containers and `DepartureBoard` shell (`8px` / `xl` reserved for outer overlays; `999px` / `pill` excluded from routine UI chrome).
- **Icons**: Custom `24px`-grid vector line icons (`1.6px` stroke, round caps) placed directly inline—never inside tinted square badges.

## Components

### DepartureBoard
Committed dark railway header card (`6px` radius, `1px` rail border) displaying a `8px` status square, sentence-case status label, optional clock-pill window-shift trigger on the right, and a divided body housing `40px` tabular countdown digits, daily kcal/protein target, and `DayBand` strip.

### DayBand
Full-width `34px`-tall horizontal 24-hour timetable strip (`3px` radius, `1px` border) anchored to `00`, `06`, `12`, `18`, and `24` monospace axis ticks. Renders the eating window in Track Cobalt (`#1B5E99` / `#4D9BE6`) or Signal Red (`#D92B1E` / `#F04438`) when open, `2px` hairline vertical tick marks for scheduled stops (turning Clearance Green `#1F7A4D` / `#36B37E` when completed), and a live triangular stem cursor that sweeps to `now` over `720ms` (or sits statically under reduced motion).

### NowCutRule
Razor-thin `2px` Signal Red horizontal divider (`pointer-events: none`) intersecting the daily `Fahrtplan` agenda between past and upcoming stops, anchored on the left by a `2px`-radius solid Signal Red monospace timestamp badge (`HH:MM`) and optional `NOW` / `JETZT` label.

### ProportionBar
Horizontal `8px`-tall segmented bar (`2px` radius, `1px` border) with `1px` surface dividers separating proportional macro or energy segments, paired underneath with a wrapping swatch-and-value legend (`8px` square swatches + `tabular-nums` values) supporting both light card and dark rail contexts.

### Buttons
- **Shape:** Tight `4px` radius (`2px` on landing hero CTA plates), minimum `44px` (`sm`), `48px` (`md`), or `52px` (`lg`) touch height, `12px–22px` horizontal padding.
- **Primary / Ember:** Solid Track Cobalt (`#1B5E99` / `#4D9BE6`) for default actions or Signal Red (`#D92B1E` / `#F04438`) for urgent eating-window / landing actions, paired with crisp high-contrast foreground text (`#FFFFFF` or `#0B1016` on dark cobalt).
- **Hover / Focus / Active:** Web `2px` `#4D9BE6` focus-visible outline (`2px` offset), active press feedback (`opacity: 0.78`, `scale(0.97)`), disabled state falling back to track well (`#E6E3DA` / `#1C2533`) with `1px` border.
- **Secondary / Outline / Ghost:** Secondary uses elevated surface (`#ECEAE2` / `#222D3D`); outline uses transparent fill with `1px` strong hairline; ghost uses transparent fill with semantic ink.

### Chips
- **Style:** `3px` radius, `44px` minimum height, `10px 14px` padding, `1px` border.
- **State:** Unselected uses elevated surface (`#ECEAE2` / `#222D3D`) with primary ink; selected fills solidly with the active tone (default Track Cobalt) and contrasting foreground.

### Cards / Containers
- **Corner Style:** `6px` radius (`lg`).
- **Background:** Platform Card (`#FFFFFF`) in light mode, Night Platform (`#161E29`) in dark mode, or translucent semantic wash (`10%` tint) for toned alerts.
- **Shadow Strategy:** Flat (`none`); relies on `1px` hairline borders (`rgba(20, 25, 31, 0.14)` / `rgba(244, 243, 238, 0.17)`).
- **Internal Padding:** `16px` (`base`).

### Inputs / Fields
- **Style:** Track Well background (`#E6E3DA` light / `#1C2533` dark), `4px` radius, hairline border, `46px` height, `12px` horizontal padding, mandatory `16px` minimum font size on web to prevent mobile auto-zoom, and Signal Red (`#D92B1E`) text caret.
- **Focus:** `2px solid #4D9BE6` focus-visible outline with `2px` offset on web.

### Navigation
- **Docked Tab Bar:** Full-width `52px` bar seated in normal flex flow below `Screen` (`#FFFFFF` light / `#161E29` dark, `1px` top border) with `2px` Track Cobalt top active indicator bar, `20px` stroke icon, `10.5px` label, zero animation on tab switch.
- **SegmentedControl:** `4px` radius well (`#E6E3DA` / `#1C2533`) with `3px` padding; active `3px`-radius `44px`-tall segment lifts to `#FFFFFF` (light) or `#222D3D` (dark) with `1px` strong border.
- **NavRow:** `4px` radius, `52px` min height, `1px` border, `20px` leading vector icon, primary/secondary text, optional `tabular-nums` trailing value, and `16px` right chevron.

## Do's and Don'ts

### Do:
- **Do** anchor daily screens with the dark `DepartureBoard` (`#14191F` light / `#203048` dark) and `tabular-nums` numerals for immediate clock scannability.
- **Do** ration Signal Red (`#D92B1E` / `#F04438`) strictly for the live `NowCutRule`, active eating-window state, landing `NOW` block/CTA, and error or overrun alerts.
- **Do** preserve `44px`+ touch targets, `16px` minimum input font size on web, and explicit margin spacing (`marginTop` / `marginRight`) with zero `gap` properties.
- **Do** use flat surfaces separated by `1px` hairline dividers and `2px`–`6px` architectural corners.
- **Do** write all labels, section headers, and timetable rows in natural sentence case unless displaying a clock/timetable code (`NOW`, `TRAIN`, `MEAL`).

### Don't:
- **Don't** introduce circular Apple-Health progress rings, soft concentric gauges, or rounded `999px` pill clutter on cards and chips.
- **Don't** place blurred drop shadows on resting cards or add entrance stagger delays on mount.
- **Don't** wrap vector icons inside square colored background badges or use platform emoji as UI icons.
- **Don't** use `gap`, `rowGap`, or `columnGap` in React Native / React Native Web stylesheets.
- **Don't** use floating capsule bottom tab bars that occlude scrollable content.
