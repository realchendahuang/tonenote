# DESIGN.md — Mantine UI Developer System (Clean-Room Specification)

> Unofficial clean-room open-source token study normalized from **Mantine UI (`github.com/mantinedev/mantine` & `mantine.dev`, MIT)** and the **Open Color** 10-step luminance palette. Captures the unmistakable developer ergonomics that made Mantine a favorite React UI suite: Open Color 10-step scales anchored by `#228BE6` signature blue, crisp `#F8F9FA` light and `#1A1B1E` / `#242424` / `#2E2E2E` charcoal dark surfaces, the iconic `filled` / `light` / `outline` / `subtle` button grammar, progressive `xs / sm / md / lg` radius tokens, keyboard-first Spotlight `⌘K` workflows, and rich validated form controls. All product flows use the fictional clean-room developer suite **OpenForge Studio (开源锻造台)** with zero Mantine trademarks.

---

## 1. Philosophy & Visual Thesis: Pragmatic React Craft Grounded in Open Color

Developer-facing web applications — component sandboxes, hook registries, telemetry consoles, schema builders, and command-driven SaaS workspaces — demand a delicate balance between friendly approachability and zero-friction technical clarity. Purely skeletal monochrome systems can feel austere during long engineering sessions, while overly stylized consumer kits obscure form hierarchy and keyboard state. Mantine UI solves this tension through four foundational principles:

1. **Open Color 10-Step Perceptual Scale**: Every hue in Mantine is organized as an explicit 0-to-9 luminance ladder (`--mnt-blue-0` `#E7F5FF` lightest wash through `--mnt-blue-9` `#1864AB` deepest anchor). Developers never guess arbitrary tint opacities: soft light-variant containers always pull from the low end (`0–1`), interactive borders from mid-light (`3`), vibrant visual indicators from the center (`5–6`), and high-contrast text/button fills from the calibrated deep steps (`8–9` in Light, `3–4` with deep ink in Dark).
2. **Four-Variant Expressive Button Grammar**: Rather than forcing every interface into a crude primary/secondary binary, Mantine standardizes four immediately legible action weights — `filled` (high-emphasis solid fill), `light` (soft chromatic wash with crisp matching ink), `outline` (transparent/surface fill framed by a chromatic hairline), and `subtle` (borderless ghost trigger revealing its soft tint on hover) — complemented by `default` neutral and `danger` destructive triggers.
3. **Charcoal Dark Comfort Over Harsh Black**: Mantine's dark mode deliberately avoids high-glare `#000000` backdrops. Its v7 charcoal ladder steps cleanly from `#1A1B1E` (`--mnt-bg-canvas`) through `#242424` (`--mnt-bg-surface`) to `#2E2E2E` (`--mnt-bg-elevated`), separating cards, Spotlight overlays, and nested form wells via subtle luminance deltas and `1px` `#373A40` hairlines.
4. **Keyboard-First Form & Spotlight Ergonomics**: Every input, segmented control, switch, and Spotlight command palette entry treats keyboard accessibility as a first-class aesthetic element — combining dual-offset focus rings (`--mnt-shadow-focus`), crisp `<kbd>` keycap indicators, subtle `1px` press feedback, and accessible inline validation messages.

---

## 2. Color & Surface Hierarchy (`tokens.css` Canonical Map)

All light surfaces, charcoal dark steps, Open Color blue scale stops, and semantic status tokens in `tokens.css` are paired symmetrically across Light (`:root`) and Dark (`.dark`) with mathematically audited WCAG 2.1 AA+ contrast ratios.

| Semantic Role                   | Token (`tokens.css`)                                                          | Light (`:root`)                               | Dark (`.dark`)                                | Developer Suite Usage                                                                                                                                  |
| :------------------------------ | :---------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Root Base Backdrop**          | `--mnt-bg`                                                                    | `#ffffff`                                     | `#1a1b1e`                                     | Document root backdrop and full-width sticky headers                                                                                                   |
| **Application Canvas**          | `--mnt-bg-canvas`                                                             | `#f8f9fa`                                     | `#1a1b1e`                                     | Outer Open Color `gray[0]` / charcoal `dark[7]` workspace frame                                                                                        |
| **Card / Paper Surface**        | `--mnt-bg-surface`                                                            | `#ffffff`                                     | `#242424`                                     | Paper cards, form containers, prop tables, auth panels                                                                                                 |
| **Elevated Panel / Popover**    | `--mnt-bg-elevated`                                                           | `#ffffff`                                     | `#2e2e2e`                                     | Nested inspector wells, elevated code preview bars, dropdown menus                                                                                     |
| **Subtle Fill Well**            | `--mnt-bg-subtle`                                                             | `#f1f3f5`                                     | `#2c2e33`                                     | Segmented control tracks, `<kbd>` keycaps, skeleton bars, code wells                                                                                   |
| **Interactive Hover Surface**   | `--mnt-bg-hover`                                                              | `#e9ecef`                                     | `#373a40`                                     | Hovered neutral table rows, subtle menu rows, secondary button hover                                                                                   |
| **Spotlight Palette Surface**   | `--mnt-bg-spotlight`                                                          | `#ffffff`                                     | `#242424`                                     | Floating Spotlight `⌘K` command search shell paired with elevated shadow                                                                               |
| **Open Color Blue 0–2**         | `--mnt-blue-0` / `--mnt-blue-1` / `--mnt-blue-2`                              | `#e7f5ff` / `#d0ebff` / `#a5d8ff`             | `#e7f5ff` / `#d0ebff` / `#a5d8ff`             | Soft washes, swatch strip steps 0–2, light-variant backdrop reference                                                                                  |
| **Open Color Blue 3–5**         | `--mnt-blue-3` / `--mnt-blue-4` / `--mnt-blue-5`                              | `#74c0fc` / `#4dabf7` / `#339af0`             | `#74c0fc` / `#4dabf7` / `#339af0`             | Dark-mode active links, focus halos, dark-mode filled button ramp                                                                                      |
| **Open Color Blue 6–7**         | `--mnt-blue-6` / `--mnt-blue-7`                                               | `#228be6` / `#1c7ed6`                         | `#228be6` / `#1c7ed6`                         | Iconic Mantine brand accent (`#228BE6`), progress bars, decorative icons                                                                               |
| **Open Color Blue 8–9**         | `--mnt-blue-8` / `--mnt-blue-9`                                               | `#1971c2` / `#1864ab`                         | `#1971c2` / `#1864ab`                         | AA/AAA text-bearing Light primary fills and light-variant foreground ink                                                                               |
| **Brand Graphic Accent**        | `--mnt-brand-accent`                                                          | `#228be6`                                     | `#339af0`                                     | Non-text brand marks, active border accents, progress bar tracks, charts                                                                               |
| **Primary Filled Action**       | `--mnt-primary`                                                               | `#1971c2`                                     | `#4dabf7`                                     | `filled` primary buttons, checked switches, active checkbox fills                                                                                      |
| **Primary Hover / Active**      | `--mnt-primary-hover` / `--mnt-primary-active`                                | `#1864ab` / `#145594`                         | `#74c0fc` / `#339af0`                         | High-contrast hover and active press states for `filled` triggers                                                                                      |
| **Ink on Primary Fill**         | `--mnt-ink-on-primary`                                                        | `#ffffff`                                     | `#09131d`                                     | Guaranteed WCAG AA/AAA foreground label on `--mnt-primary` (`5.02 / 7.56`)                                                                             |
| **Primary Inline / Outline**    | `--mnt-primary-ink` / `--mnt-primary-border`                                  | `#1971c2` / `#74c0fc`                         | `#74c0fc` / `#2a527a`                         | `outline` and `subtle` button labels, active links, active tab underlines                                                                              |
| **Light-Variant Soft Pair**     | `--mnt-primary-soft` / `--mnt-primary-ink-soft`                               | `#e7f5ff` / `#1864ab`                         | `#192c42` / `#a5d8ff`                         | `light` buttons, highlighted Spotlight commands, tinted info badges                                                                                    |
| **Primary Content Ink**         | `--mnt-ink`                                                                   | `#212529`                                     | `#f1f3f5`                                     | Primary headings, input values, command titles, table cell primary text                                                                                |
| **Secondary Body Ink**          | `--mnt-ink-secondary`                                                         | `#495057`                                     | `#c9c9c9`                                     | Component descriptions, RFC commentary, helper paragraphs, secondary cells                                                                             |
| **Muted Metadata Ink**          | `--mnt-ink-muted`                                                             | `#5c646d`                                     | `#a6aab2`                                     | Table column headers, timestamps, input descriptions, `<kbd>` hints                                                                                    |
| **Disabled Control Ink**        | `--mnt-ink-disabled`                                                          | `#adb5bd`                                     | `#696969`                                     | Strictly non-interactive disabled controls and placeholder chrome                                                                                      |
| **Borders & Focus Edge**        | `--mnt-border` / `--mnt-border-strong` / `--mnt-border-focus`                 | `#dee2e6` / `#ced4da` / `#228be6`             | `#373a40` / `#494d55` / `#4dabf7`             | Card frames, input outlines, table dividers, focused control border                                                                                    |
| **Success (Open Color Teal)**   | `--mnt-success` / `--mnt-success-soft` / `--mnt-success-ink`                  | `#12b886` / `#e6fcf5` / `#087f5b`             | `#20c997` / `#0e2b24` / `#63e6be`             | Passing builds, typed hook status, stable release tags (`--mnt-success-border`)                                                                        |
| **Warning (Open Color Orange)** | `--mnt-warning` / `--mnt-warning-soft` / `--mnt-warning-ink`                  | `#fd7e14` / `#fff4e6` / `#9c4700`             | `#ffa94d` / `#33220d` / `#ffc078`             | Deprecation notices, peer-dep alerts, canary badges (`--mnt-warning-border`)                                                                           |
| **Danger (Open Color Red)**     | `--mnt-danger` / `--mnt-danger-soft` / `--mnt-danger-ink`                     | `#c92a2a` / `#fff5f5` / `#c92a2a`             | `#c92a2a` / `#38181a` / `#ffa8a8`             | Destructive buttons (`--mnt-danger-hover`, `--mnt-ink-on-danger`), form errors (`--mnt-danger-border`)                                                 |
| **Grape & Cyan Accents**        | `--mnt-grape-soft` / `--mnt-grape-ink` / `--mnt-cyan-soft` / `--mnt-cyan-ink` | `#f8f0fc` / `#7928ca` / `#e3fafc` / `#0b7285` | `#2b1936` / `#da77f2` / `#0d2b33` / `#66d9e8` | Package scope tags (Hooks in Grape, Forms/CLI in Cyan; borders `--mnt-grape-border`, `--mnt-cyan-border`, graphic accents `--mnt-grape`, `--mnt-cyan`) |

---

## 3. Typography & CJK Discipline

Mantine pairs neutral geometric Latin sans typography with crisp technical monospace for React props, hook signatures, CSS variable readouts, and keyboard shortcuts, extended cleanly for bilingual Simplified Chinese / Latin engineering teams:

- **Developer UI Sans (`--mnt-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Guarantees uniform x-height and crisp anti-aliasing from `11px` Spotlight badges up to `28px` developer portal hero headlines with zero Songti serif fallback.
- **Code & Telemetry Monospace (`--mnt-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Combined with `.mnt-tabular` (`font-variant-numeric: tabular-nums`) across bundle sizes (`4.2 kB`), hook latency metrics, version tags (`v7.15`), and Open Color hex readouts so columns never jitter on state updates.

| Typographic Role            | Font Stack        | Size / Weight       | Line Height | Tracking   | Developer Interface Usage                                          |
| :-------------------------- | :---------------- | :------------------ | :---------- | :--------- | :----------------------------------------------------------------- |
| **Portal Hero Title**       | `--mnt-font-sans` | `22px–28px` / `700` | `1.22`      | `-0.025em` | Developer suite overview headers and major workspace page titles   |
| **Paper / Section Heading** | `--mnt-font-sans` | `15px–17px` / `600` | `1.4`       | `-0.01em`  | Paper card headers, Spotlight group headers, RFC panel headings    |
| **Body & Form Copy**        | `--mnt-font-sans` | `14px` / `400–500`  | `1.55–1.65` | `0`        | Documentation paragraphs, input values, bilingual RFC comments     |
| **Dense Table & Control**   | `--mnt-font-sans` | `12px–13px` / `500` | `1.45`      | `0`        | Package tables, segmented tabs, button labels, inline form hints   |
| **Props, CLI & Keycaps**    | `--mnt-font-mono` | `11px–13px` / `500` | `1.4`       | `0.01em`   | Hook names (`useSpotlight`), CLI snippets, `⌘K` keycaps, hex codes |

### CJK Bilingual Pairing Rules

1. Add a comfortable `1.6`–`1.68` line-height on multi-line Simplified Chinese RFC descriptions and error notices so dense Chinese characters never collide vertically with inline monospace code pills.
2. Separate Chinese labels and Latin/numeric tokens with clear typographic rhythm (e.g., `Open Color 10 级色阶` rather than cramped unspaced strings) and avoid italicizing CJK text.
3. Keep action button copy concise (`2–6` Chinese characters or `1–3` English words) with `whitespace-nowrap` so `filled / light / outline / subtle` toolbar groups wrap cleanly as whole buttons rather than breaking mid-word.

---

## 4. Layout Rhythm, Geometry & 390px Safety

1. **Structured Paper Grid Over Subtle Canvas**: Top sticky navigation bars sit on `--mnt-bg-surface` separated by a single `1px` `--mnt-border` hairline over a `--mnt-bg-canvas` (`#F8F9FA` Light / `#1A1B1E` Dark) field. Modular `MantinePaper` containers float with `--mnt-shadow-xs` or `--mnt-shadow-sm` and clean `16px–20px` internal padding.
2. **Progressive Mantine Radius Ladder**:
   - `--mnt-radius-xs` (`2px`): Ultra-compact dense indicators, micro swatch cells, tight code tags.
   - `--mnt-radius-sm` (`4px`): Mantine's canonical default radius for buttons, text inputs, badges, segmented controls, checkboxes, and `<kbd>` keycaps.
   - `--mnt-radius-md` (`8px`): Paper cards, Spotlight command modal shells, RFC discussion panels, and elevated popovers (`--mnt-shadow-md` / `--mnt-shadow-spotlight`).
   - `--mnt-radius-lg` (`16px`): Feature showcase banners and interactive radius-preview containers.
   - `--mnt-radius-pill` (`9999px`): Exclusively for toggle switch tracks, status indicator dots, and optional pill badges.
3. **Spotlight Overlay Hierarchy**: When rendering the interactive Spotlight command palette in desktop or mobile layouts, constrain search input height to `44px`, group actions under uppercase `11px` `--mnt-ink-muted` headers, and render active commands in `--mnt-primary-soft` with a right-aligned `↵` enter keycap.
4. **390px / 540px Responsive Safety**:
   - Every scene root enforces `overflow-x-hidden` and `w-full`.
   - All multi-column split panes (`lg:grid-cols-12`) collapse cleanly to a single column below `1024px`, with `min-w-0` on every flex and grid child so long package identifiers or CLI commands truncate gracefully instead of pushing page width.
   - All dense package/hook tables and token contrast matrices sit inside dedicated `overflow-x-auto` containers with sensible minimum column widths.
   - Segmented control groups and filter chip bars use `flex-wrap` so mobile operators at `390px` never encounter clipped tabs or unreachable controls.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- `OpenForgeMark`: Clean-room geometric developer prism emblem using `--mnt-primary` and `--mnt-ink-on-primary` (zero Mantine trademarks).
- `MantineButton`: Six variants — `filled`, `light`, `outline`, `subtle`, `default`, and `danger` — across `xs | sm | md | lg` sizes with customizable `radius` (`xs | sm | md | lg`), `loading` (`<MantineSpinner>`), `disabled`, tactile `.mnt-ctrl` `1px` active depression, and `.mnt-focus` dual-offset focus rings.
- `MantineBadge`: Compact status and category tags supporting `light` and `outline` appearances across `blue | neutral | success | warning | danger | grape | cyan` tones.
- `MantinePaper`, `MantineInput`, `MantineSwitch`, `MantineSegmented`, `MantineAlert`, and `MantineSkeleton`: Complete interactive form and feedback coverage including `.mnt-input-error` + `aria-invalid="true"` + `role="alert"` inline validation and animated shimmer placeholders.

### Component State Matrix

| Component                       | Default                                                                      | Hover                                                    | Active / Focus-Visible                                                   | Disabled / Loading / Error                                                                  |
| :------------------------------ | :--------------------------------------------------------------------------- | :------------------------------------------------------- | :----------------------------------------------------------------------- | :------------------------------------------------------------------------------------------ |
| **`MantineButton` (`filled`)**  | `--mnt-primary` bg, `--mnt-ink-on-primary` text, `4px` (`--mnt-radius-sm`)   | Shifts to `--mnt-primary-hover` (`100ms`, `.mnt-ctrl`)   | `translateY(1px)` press + `--mnt-primary-active`; `.mnt-focus` dual ring | `disabled`: `opacity-50`, `cursor-not-allowed`; `loading`: `aria-busy` + `<MantineSpinner>` |
| **`MantineButton` (`light`)**   | `--mnt-primary-soft` bg, `--mnt-primary-ink-soft` ink, transparent border    | Deepens subtle surface emphasis via smooth hover opacity | `translateY(1px)` tactile press + `--mnt-shadow-focus`                   | Preserves soft tint contrast cleanly across both Light and Charcoal Dark                    |
| **`MantineButton` (`outline`)** | Transparent / surface bg, `1px` `--mnt-primary-border`, `--mnt-primary-ink`  | Washes background with `--mnt-primary-soft`              | `translateY(1px)` press + crisp `--mnt-border-focus` halo                | Border and label dim uniformly when disabled                                                |
| **`MantineButton` (`subtle`)**  | Transparent bg & border, `--mnt-primary-ink` label                           | Reveals `--mnt-primary-soft` pill wash (`100ms`)         | `translateY(1px)` press + `.mnt-focus` ring                              | Retains crisp hit area without visual border clutter                                        |
| **`MantineInput`**              | `--mnt-bg-surface`, `1px` `--mnt-border-strong`, `4px` radius                | Border tightens toward `--mnt-border-focus`              | `--mnt-border-focus` + `--mnt-shadow-focus`                              | `.mnt-input-error` sets `--mnt-danger` border + `--mnt-shadow-danger` + `role="alert"`      |
| **`MantineSegmented`**          | `--mnt-bg-subtle` track, `4px` radius, inactive `--mnt-ink-secondary` labels | Hovered option darkens toward `--mnt-ink`                | Active option floats on `--mnt-bg-surface` + `--mnt-shadow-xs`           | Supports keyboard focus ring on every segment trigger                                       |

### Motion Choreography

| Token / Keyframe                       | Timing & Curve                                                   | Role                                                                   |
| :------------------------------------- | :--------------------------------------------------------------- | :--------------------------------------------------------------------- |
| `--mnt-dur-fast` + `.mnt-ctrl`         | `100ms` `--mnt-ease-standard` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Button hover/color swap, `1px` tactile click depression, row highlight |
| `--mnt-dur-base` + `mnt-panel-in`      | `150ms` `--mnt-ease-standard`                                    | Tab content switch, segmented indicator change, prop inspector reveal  |
| `--mnt-dur-modal` + `mnt-spotlight-in` | `200ms` `--mnt-ease-standard`                                    | Spotlight `⌘K` command dialog subtle `-6px` scale-in entrance          |
| `mnt-spin` / `mnt-shimmer`             | `680ms` linear / `1300ms` ease                                   | Async button spinner and package table skeleton loading bars           |

All transitions, `translateY(1px)` press transforms, and keyframe loops collapse cleanly to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background combination across Light (`:root`) and Dark (`.dark`) is mathematically verified to exceed WCAG 2.1 AA (`>= 4.5:1` for normal text and UI labels):

- **Why Open Color `blue[6]` (`#228BE6`) Is Split From Text-Bearing Primary**:
  - Raw Open Color `blue[6]` (`--mnt-blue-6`, `#228BE6`) achieves `3.56:1` against `#FFFFFF`, which satisfies WCAG 2.1 non-text graphics (`>= 3.0:1`) for progress fills, focus borders, icons, and brand swatches (`--mnt-brand-accent`), but falls short of the `4.5:1` normal-text threshold.
  - Therefore, text-bearing `filled` buttons in Light mode calibrate smoothly two steps down the identical Open Color `blue` ramp to `--mnt-blue-8` (`#1971C2`, **`5.02:1` AA** with `#FFFFFF`), hover to `--mnt-blue-9` (`#1864AB`, **`6.09:1`**), and press to `#145594` (**`7.62:1` AAA**).
  - In Light `light`-variant buttons and Spotlight highlights, `--mnt-primary-ink-soft` (`#1864AB`) on `--mnt-primary-soft` (`#E7F5FF`) achieves **`5.48:1`** (AA).
- **Charcoal Dark Polarity Calibration**:
  - In `.dark`, `--mnt-primary` steps up to Open Color `blue[4]` (`#4DABF7`) for crisp luminance over `#242424` charcoal cards, paired exclusively with deep midnight ink `--mnt-ink-on-primary` (`#09131D`) for **`7.56:1` AAA** (`9.52:1` on hover `#74C0FC`, `6.25:1` on active `#339AF0`).
  - Inline links and `outline`/`subtle` buttons use `--mnt-primary-ink` (`#74C0FC`) achieving **`8.76:1`** on `#1A1B1E` and **`7.90:1`** on `#242424`; `light`-variant badges pair `--mnt-primary-ink-soft` (`#A5D8FF`) over `--mnt-primary-soft` (`#192C42`) at **`9.37:1` AAA**.
- **Neutral Ink Ladder Verification**:
  - Light: `--mnt-ink` (`#212529`) on `#FFFFFF` = **`15.43:1`**, on `#F8F9FA` = **`14.63:1`**; `--mnt-ink-secondary` (`#495057`) on `#F8F9FA` = **`7.76:1`**; `--mnt-ink-muted` (`#5C646D`) on `#FFFFFF` = **`6.00:1`**, on `#F8F9FA` = **`5.69:1`**, on `#F1F3F5` = **`5.40:1`** (reserving `--mnt-ink-disabled` `#ADB5BD` strictly for non-interactive disabled chrome).
  - Dark: `--mnt-ink` (`#F1F3F5`) on `#1A1B1E` = **`15.48:1`**, on `#242424` = **`13.96:1`**, on `#2E2E2E` = **`12.21:1`**; `--mnt-ink-secondary` (`#C9C9C9`) on `#2E2E2E` = **`8.20:1`**; `--mnt-ink-muted` (`#A6AAB2`) on `#242424` = **`6.66:1`**, on `#2E2E2E` = **`5.83:1`**.
- **Semantic Status Pairs**:
  - Teal Success (`4.67:1` L / `9.78:1` D), Orange Warning (`5.83:1` L / `9.50:1` D), Red Danger soft (`5.10:1` L / `8.69:1` D), Solid Danger CTA (`5.46:1` L & D), Grape (`6.35:1` L / `6.10:1` D), and Cyan (`5.15:1` L / `8.97:1` D).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** place `#FFFFFF` text on Dark-mode `--mnt-primary` (`#4DABF7`, only `2.48:1`) or on raw Light `--mnt-blue-6` (`#228BE6`, `3.56:1`) — always pair filled primary controls with `--mnt-primary` and `--mnt-ink-on-primary` (`5.02:1` Light / `7.56:1` Dark).
2. **NEVER** crush Mantine's charcoal dark mode (`#1A1B1E` / `#242424` / `#2E2E2E`) into flat `#000000` black or wash out Light mode with muddy gray cards instead of crisp `#FFFFFF` Paper surfaces over `#F8F9FA`.
3. **NEVER** collapse all actions into identical solid blue buttons — enforce Mantine's `filled` / `light` / `outline` / `subtle` hierarchy so every toolbar and Spotlight card reads effortlessly at a glance.
4. **NEVER** use raw disabled gray (`--mnt-ink-disabled` `#ADB5BD` / `#696969`) for readable metadata, table headers, or input descriptions — always use `--mnt-ink-muted` (`>= 5.40:1`).
5. **NEVER** hardcode literal hex colors inside scene components that break Light/Dark polarity toggling — route every background, border, shadow, and text color through `--mnt-*` tokens.
6. **NEVER** leave dense hook/package tables unwrapped without `overflow-x-auto` or omit `min-w-0` on flex/grid containers, which breaks `390px` mobile viewports.
7. **NEVER** ship Mantine logos or proprietary assets, and never let Simplified Chinese engineering documentation fall back to Songti serif typefaces.
