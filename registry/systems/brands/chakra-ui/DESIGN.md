# DESIGN.md — Chakra UI v3 Accessible Modular System (Clean-Room Specification)

> Unofficial clean-room open-source token study normalized from **Chakra UI v3 (`github.com/chakra-ui/chakra-ui` & `chakra-ui.com`, MIT)** and its headless state-machine foundation **Ark UI (`github.com/chakra-ui/ark`, MIT)**. Captures the unmistakable calm engineering craft that defines Chakra UI: unmistakable Chakra Teal (`#319795` heritage anchor and `#0D9488` v3 accent, mathematically calibrated to WCAG 2.1 AA/AAA on all text-bearing controls), crisp Zinc light (`#FAFAFA` / `#FFFFFF` / `#F4F4F5`) and deep `#09090B` / `#111114` / `#18181B` dark surfaces, Panda-inspired composable recipe variants (`solid` / `subtle` / `surface` / `outline`), crisp dual-offset focus rings, and accessible slide-over Drawer and anchored Popover ergonomics. All product scenes demonstrate the fictional clean-room developer platform **Kinetix UI Lab (灵动组合台)** with zero Chakra UI trademarks.

---

## 1. Philosophy & Visual Thesis: Calm Modular Accessibility Powered by Recipes

Modern React design systems often fracture along two opposite extremes: hyper-minimal headless primitives that leave product teams reinventing contrast and hover states from scratch, or rigid visual templates whose component APIs resist composition and break down when dark mode or accessibility audits arrive. Chakra UI v3 bridges this divide by pairing **Ark UI** headless WAI-ARIA state machines with a **Panda-inspired semantic recipe engine** grounded in calm visual discipline.

Four architectural principles govern every pixel and token in this system:

1. **Calm Chakra Teal Over Fatiguing Neon**: Whereas many developer platforms lean on hyper-saturated electric blues or aggressive neons, Chakra UI's signature emotional anchor is a composed, restorative Teal (`--chk-teal-heritage` `#319795` and v3 `--chk-teal-600` `#0D9488`). Teal conveys steadiness during prolonged code review, accessibility auditing, and schema configuration while maintaining instant brand legibility against neutral Zinc paper and dark obsidian planes. To guarantee uncompromising readability, graphic accents remain vibrant while every text-bearing fill steps down to WCAG 2.1 AA/AAA anchors (`--chk-primary` `#0F766E` with `#FFFFFF` at `5.47:1` in Light; `#2DD4BF` with `#042F2E` at `7.77:1` in Dark).
2. **Composable Recipe Grammar (`solid` / `subtle` / `surface` / `outline`)**: Chakra UI v3 replaces ad-hoc prop styling with predictable, cross-component **Recipes** (`defineRecipe`). Whether rendering an action button, a status badge, a toggle chip, or an inspector trigger, four canonical visual weights govern hierarchy consistently:
   - **`solid`**: High-emphasis saturated fill (`--chk-primary` + `--chk-ink-on-primary`), strictly rationed to one primary commitment per toolbar or card.
   - **`surface`**: Chakra v3's tactile signature hybrid — a gentle tinted backdrop (`--chk-primary-soft`) framed by a crisp `1px` chromatic hairline (`--chk-primary-border`) and deep readable ink (`--chk-primary-ink-soft`), ideal for interactive Drawer triggers and secondary command pills.
   - **`subtle`**: Borderless soft wash (`--chk-primary-soft` + `--chk-primary-ink-soft`) that lowers visual noise in dense tables, filter bars, and popover action lists.
   - **`outline`**: Transparent/surface interior framed by a crisp border (`--chk-primary-border-strong` or `--chk-border-strong`), giving clear hit-target geometry without competing with `solid` fills.
3. **Crisp Zinc Polarity Without Muddy Grays**: Light mode relies on pure `#FFFFFF` cards (`--chk-bg-surface`) resting over a whisper-light `#FAFAFA` (`--chk-bg-canvas`) field and `#F4F4F5` (`--chk-bg-subtle`) recessed wells, bounded by crisp `#E4E4E7` hairlines. Dark mode deliberately avoids muddy brownish charcoal or flat zero-elevation black, stepping cleanly through `#09090B` (`--chk-bg-canvas`), `#111114` (`--chk-bg-surface` / `--chk-bg-drawer`), and `#18181B` (`--chk-bg-elevated`) so slide-over drawers and anchored popovers read with effortless spatial depth.
4. **WAI-ARIA Accessibility as Visible Craft**: In Chakra UI v3, keyboard ergonomics are never hidden afterthoughts. Dual-offset focus rings (`--chk-shadow-focus`), explicit `data-state="open|closed"` indicators, Esc-dismissible Drawers with readable scrims (`--chk-scrim`), anchored Popovers with clear directional hierarchy, and inline `role="alert"` error states are designed as signature aesthetic elements that make interfaces feel trustworthy and engineered.

---

## 2. Color & Surface Hierarchy (`tokens.css` Canonical Map)

Every surface, Zinc neutral step, Chakra Teal ramp stop, semantic status token, and shadow variable in `tokens.css` is paired symmetrically across Light (`:root`) and Dark (`.dark`) with mathematically verified WCAG 2.1 AA+ contrast ratios.

| Semantic Role                       | Token (`tokens.css`)                                                                  | Light (`:root`)                               | Dark (`.dark`)                                | Modular Console & Recipe Usage                                                                                                                     |
| :---------------------------------- | :------------------------------------------------------------------------------------ | :-------------------------------------------- | :-------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Root Base Backdrop**              | `--chk-bg`                                                                            | `#ffffff`                                     | `#09090b`                                     | Document root background and full-bleed sticky shell headers                                                                                       |
| **Application Canvas**              | `--chk-bg-canvas`                                                                     | `#fafafa`                                     | `#09090b`                                     | Outer Zinc `50` / `950` page workspace framing elevated cards                                                                                      |
| **Primary Card Surface**            | `--chk-bg-surface`                                                                    | `#ffffff`                                     | `#111114`                                     | Recipe cards, form containers, RFC review panels, inventory tables                                                                                 |
| **Elevated Plane / Popover**        | `--chk-bg-elevated`                                                                   | `#ffffff`                                     | `#18181b`                                     | Anchored Popover bodies, nested code inspectors, dropdown menus                                                                                    |
| **Subtle Recessed Well**            | `--chk-bg-subtle`                                                                     | `#f4f4f5`                                     | `#1f1f24`                                     | Segmented control tracks, CLI command boxes, `<kbd>` caps, skeletons                                                                               |
| **Interactive Hover Well**          | `--chk-bg-hover`                                                                      | `#e4e4e7`                                     | `#27272a`                                     | Hovered neutral table rows, ghost button hover wash, menu rows                                                                                     |
| **Slide-Over Drawer Plane**         | `--chk-bg-drawer`                                                                     | `#ffffff`                                     | `#111114`                                     | Accessible right-hand Drawer panel paired with `--chk-shadow-drawer`                                                                               |
| **Overlay Scrim Backdrop**          | `--chk-scrim`                                                                         | `rgba(9, 9, 11, 0.42)`                        | `rgba(0, 0, 0, 0.64)`                         | Translucent backdrop dimming background content when Drawer opens                                                                                  |
| **Chakra Teal Light Ramp (50–200)** | `--chk-teal-50` / `--chk-teal-100` / `--chk-teal-200`                                 | `#f0fdfa` / `#ccfbf1` / `#99f6e4`             | `#f0fdfa` / `#ccfbf1` / `#99f6e4`             | Subtle washes, Light-mode `surface` fills, swatch strip steps 50–200                                                                               |
| **Chakra Teal Mid Ramp (300–500)**  | `--chk-teal-300` / `--chk-teal-400` / `--chk-teal-500`                                | `#5eead4` / `#2dd4bf` / `#14b8a6`             | `#5eead4` / `#2dd4bf` / `#14b8a6`             | Dark-mode primary fill ramp, interactive teal borders, progress bars                                                                               |
| **Heritage & v3 Graphic Teal**      | `--chk-teal-heritage` / `--chk-teal-600`                                              | `#319795` / `#0d9488`                         | `#319795` / `#0d9488`                         | Iconic Chakra Teal swatch anchor (`#319795`) & v3 graphic accent (`#0D9488`)                                                                       |
| **Chakra Teal Deep Ramp (700–900)** | `--chk-teal-700` / `--chk-teal-800` / `--chk-teal-900`                                | `#0f766e` / `#115e59` / `#134e4a`             | `#0f766e` / `#115e59` / `#134e4a`             | Light-mode AA/AAA `solid` fills, hover/active states, and deep soft ink                                                                            |
| **Brand Graphic Accent**            | `--chk-brand-accent`                                                                  | `#0d9488`                                     | `#14b8a6`                                     | Non-text brand mark accents, focus border cues, progress fills, charts                                                                             |
| **Primary Solid Fill**              | `--chk-primary`                                                                       | `#0f766e`                                     | `#2dd4bf`                                     | `solid` buttons, checked switches, active primary badges (`5.47 / 7.77`)                                                                           |
| **Primary Hover / Active**          | `--chk-primary-hover` / `--chk-primary-active`                                        | `#115e59` / `#134e4a`                         | `#5eead4` / `#14b8a6`                         | Verified hover and pressed states preserving `>= 5.81:1` contrast                                                                                  |
| **Ink on Primary Fill**             | `--chk-ink-on-primary`                                                                | `#ffffff`                                     | `#042f2e`                                     | High-contrast label ink on `--chk-primary` (`5.47:1` L / `7.77:1` D)                                                                               |
| **Primary Inline / Soft Ink**       | `--chk-primary-ink` / `--chk-primary-ink-soft`                                        | `#0f766e` / `#115e59`                         | `#2dd4bf` / `#5eead4`                         | `outline` / `ghost` text, active links, `subtle` & `surface` foreground                                                                            |
| **Primary Soft & Hover Wash**       | `--chk-primary-soft` / `--chk-primary-soft-hover`                                     | `#f0fdfa` / `#ccfbf1`                         | `#0d2b2a` / `#113534`                         | `subtle` & `surface` backgrounds, hovered outline/ghost wash, pills                                                                                |
| **Primary Semantic Borders**        | `--chk-primary-border` / `--chk-primary-border-strong`                                | `#5eead4` / `#0d9488`                         | `#115e59` / `#2dd4bf`                         | `surface` recipe `1px` edge and crisp `outline` button frame                                                                                       |
| **Primary Content Ink**             | `--chk-ink`                                                                           | `#18181b`                                     | `#fafafa`                                     | Headings, recipe titles, drawer headers, input values, primary cells                                                                               |
| **Secondary Body Ink**              | `--chk-ink-secondary`                                                                 | `#3f3f46`                                     | `#d4d4d8`                                     | Component descriptions, review commentary, secondary helper paragraphs                                                                             |
| **Muted Metadata Ink**              | `--chk-ink-muted`                                                                     | `#52525b`                                     | `#a1a1aa`                                     | Column headers, timestamps, ARIA attribute labels, keyboard hints                                                                                  |
| **Disabled Control Ink**            | `--chk-ink-disabled`                                                                  | `#a1a1aa`                                     | `#52525b`                                     | Strictly non-interactive disabled controls and placeholder chrome                                                                                  |
| **Structural Borders & Focus**      | `--chk-border` / `--chk-border-strong` / `--chk-border-focus`                         | `#e4e4e7` / `#d4d4d8` / `#0d9488`             | `#27272a` / `#3f3f46` / `#2dd4bf`             | Card frames, table row dividers, input outlines, keyboard focus edge                                                                               |
| **Success Semantic Set**            | `--chk-success` / `--chk-success-soft` / `--chk-success-ink` / `--chk-success-border` | `#16a34a` / `#f0fdf4` / `#15803d` / `#86efac` | `#22c55e` / `#0b2919` / `#4ade80` / `#166534` | Passing WAI-ARIA checks, stable recipe badges, verified token status                                                                               |
| **Warning Semantic Set**            | `--chk-warning` / `--chk-warning-soft` / `--chk-warning-ink` / `--chk-warning-border` | `#d97706` / `#fffbeb` / `#92400e` / `#fcd34d` | `#f59e0b` / `#2e2009` / `#fbbf24` / `#854d0e` | Experimental Ark primitives, migration advisories, focus-trap alerts                                                                               |
| **Danger Semantic Set**             | `--chk-danger` / `--chk-danger-hover` / `--chk-danger-soft` / `--chk-danger-ink`      | `#b91c1c` / `#991b1b` / `#fef2f2` / `#b91c1c` | `#b91c1c` / `#dc2626` / `#331416` / `#fca5a5` | Destructive triggers (`--chk-ink-on-danger`), form errors (`--chk-danger-border`)                                                                  |
| **Cyan & Purple Accents**           | `--chk-cyan-soft` / `--chk-cyan-ink` / `--chk-purple-soft` / `--chk-purple-ink`       | `#ecfeff` / `#0e7490` / `#f5f3ff` / `#6d28d9` | `#0c2a33` / `#67e8f9` / `#24193d` / `#c4b5fd` | Category tags: Ark State Machines (Cyan), Recipes (Purple); borders `--chk-cyan-border`, `--chk-purple-border`, marks `--chk-cyan`, `--chk-purple` |
| **Elevation & Focus Shadows**       | `--chk-shadow-xs` / `--chk-shadow-sm` / `--chk-shadow-md` / `--chk-shadow-drawer`     | Soft Zinc `rgba(24,24,27,*)`                  | Deep obsidian shadows                         | Card hairline depth, Popover float, right-side Drawer drop shadow (`--chk-shadow-focus`, `--chk-shadow-danger`)                                    |

---

## 3. Typography & CJK Discipline

Chakra UI v3 pairs crisp geometric sans-serif typography with developer-grade monospace so recipe keys, ARIA roles, CSS variables, and bilingual Simplified Chinese documentation sit on a unified vertical rhythm:

- **Modular UI Sans (`--chk-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Provides clean open counters, steady x-height from `11px` recipe pills up to `30px` hero titles, and crisp macOS/Windows Simplified Chinese rendering without any Songti serif fallback.
- **Technical Monospace (`--chk-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Paired with `.chk-tabular` (`font-variant-numeric: tabular-nums`) for `defineRecipe` property tables, contrast ratios (`5.47:1`), WAI-ARIA audit counts, bundle sizes (`14.6 kB`), and keyboard shortcuts (`Esc`, `Tab`, `⌘K`).

| Typographic Role           | Font Stack        | Size / Weight       | Line Height | Tracking   | Modular Console Usage                                                  |
| :------------------------- | :---------------- | :------------------ | :---------- | :--------- | :--------------------------------------------------------------------- |
| **Portal Hero Headline**   | `--chk-font-sans` | `24px–30px` / `700` | `1.2`       | `-0.025em` | Primary landing showcase headline and top-level workbench title        |
| **Card & Drawer Heading**  | `--chk-font-sans` | `15px–18px` / `600` | `1.38`      | `-0.015em` | Recipe card titles, slide-over Drawer headers, Popover titles          |
| **Body & Review Copy**     | `--chk-font-sans` | `14px` / `400–500`  | `1.58–1.68` | `0`        | Accessibility rationales, form field inputs, engineering RFC comments  |
| **Control & Table Text**   | `--chk-font-sans` | `12px–13px` / `500` | `1.45`      | `0`        | Button labels, segmented triggers, recipe inventory rows, helper hints |
| **Recipe Props & Keycaps** | `--chk-font-mono` | `11px–13px` / `500` | `1.42`      | `0.01em`   | `colorPalette="teal"`, `data-state="open"`, hex swatches, CLI snippets |

### Bilingual CJK Pairing Rules

1. Multi-line Simplified Chinese explanations inside Drawers, Popovers, and review threads MUST maintain `1.62–1.68` line-height so dense ideographs breathe comfortably next to inline monospace recipe tags.
2. Separate Chinese copy and Latin tokens with clean spacing (e.g., `Ark UI 状态机`, `WCAG 2.1 AA 对比度`) and never apply CSS italics to Chinese text.
3. Keep recipe button labels short (`2–6` Chinese characters or `1–3` English words) with `whitespace-nowrap` so `solid / subtle / surface / outline` preview groups wrap cleanly as intact controls on narrow viewports.
4. Keep badge prefixes and WAI-ARIA state labels (`data-state="open"`, `aria-expanded`) in crisp `--chk-font-mono` with `.chk-tabular` alignment so table columns stay visually calm while filtering.

---

## 4. Layout Rhythm, Geometry & 390px Safety

Chakra UI v3 emphasizes generous breathing room around modular containers while preserving predictable geometry across desktop workbenches and `390px` mobile screens:

1. **Layered Canvas & Card Cadence**: Sticky top bars sit on `--chk-bg-surface` with a `1px` `--chk-border` divider over `--chk-bg-canvas`. Content sections follow a clean `max-w-6xl` or `max-w-5xl` column with `16px–24px` outer gutters and `16px–20px` internal card padding (`--chk-shadow-xs` / `--chk-shadow-sm`).
2. **Modular Radius Ladder**:
   - `--chk-radius-xs` (`4px`): Dense `<kbd>` keycaps, micro swatch blocks, inline code pills.
   - `--chk-radius-sm` (`6px`): Chakra v3's canonical default radius for buttons, inputs, segmented controls, and badges — noticeably friendlier than rigid `4px` while staying unmistakably engineered.
   - `--chk-radius-md` (`8px`): Popover bodies, inline alert banners, nested recipe preview wells, and compact inspector cards.
   - `--chk-radius-lg` (`12px`): Primary feature cards, hero recipe panels, and slide-over Drawer corner accents.
   - `--chk-radius-pill` (`9999px`): Exclusively for Switch tracks, status indicators, and pill tags.
3. **Accessible Drawer & Popover Ergonomics**:
   - **Slide-Over Drawer**: Docks cleanly to the right edge of the viewport or preview frame (`max-w-md w-full`) on `--chk-bg-drawer`, separated by `1px` `--chk-border` and `--chk-shadow-drawer` over `--chk-scrim`. Always exposes a visible header title, close button (`aria-label`), scrollable body, and pinned action footer.
   - **Anchored Popover**: Appears on `--chk-bg-elevated` with `1px` `--chk-border`, `--chk-radius-md`, and `--chk-shadow-md`, constrained with `max-w-[calc(100vw-2rem)]` so narrow mobile viewports never clip right-aligned popovers off-screen.
4. **390px / 540px Responsive Safety Contract**:
   - Every scene wrapper enforces `w-full overflow-x-hidden`.
   - Multi-column workspaces (`lg:grid-cols-12`) stack cleanly into single-column cards below `1024px`, with `min-w-0` on every flex and grid container so long `defineRecipe` signatures and package scopes truncate rather than stretching horizontal width.
   - Every tabular inventory and WCAG contrast matrix lives inside a dedicated `overflow-x-auto` wrapper with explicit cell spacing.
   - Filter strips, segmented controls, and four-variant button bars use `flex-wrap` so mobile touch targets remain unobstructed at `390px`.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`KinetixMark`**: Clean-room geometric interlocking teal facets SVG built on `--chk-primary` and `--chk-ink-on-primary` (zero Chakra UI trademarks).
- **`ChakraButton`**: Six recipe variants — `solid`, `subtle`, `surface`, `outline`, `ghost`, and `danger` — across `xs | sm | md | lg` sizes with `loading` (`<ChakraSpinner>`), `disabled`, subtle tactile `.chk-ctrl` press feedback, and `.chk-focus` dual-offset teal focus rings.
- **`ChakraBadge`**: Supports `solid`, `subtle`, `surface`, and `outline` appearances across `teal | neutral | success | warning | danger | cyan | purple` semantic color palettes.
- **`ChakraCard`**: Three composable container variants (`elevated`, `outline`, `subtle`) built strictly on `--chk-bg-surface`, `--chk-bg-subtle`, `--chk-border`, and `--chk-shadow-xs`.
- **`ChakraPopover` & `ChakraDrawer`**: Interactive Ark-style accessible disclosure primitives with explicit `data-state="open|closed"` semantics, `aria-expanded`, `role="dialog"`, backdrop dismissal, and `Escape` key support.
- **`ChakraInput`, `ChakraSwitch`, `ChakraSegmented`, `ChakraAlert`, and `ChakraSkeleton`**: Complete validated form and feedback primitives wired with `.chk-input-error`, `aria-invalid="true"`, `role="alert"`, and calm pulse placeholders.

### Composable Recipe State Matrix

| Component                      | Default                                                                             | Hover                                                           | Active / Focus-Visible                                            | Disabled / Loading / Error                                                                 |
| :----------------------------- | :---------------------------------------------------------------------------------- | :-------------------------------------------------------------- | :---------------------------------------------------------------- | :----------------------------------------------------------------------------------------- |
| **`ChakraButton` (`solid`)**   | `--chk-primary` bg, `--chk-ink-on-primary` ink, `6px` (`--chk-radius-sm`)           | Transitions to `--chk-primary-hover` (`110ms`, `.chk-ctrl`)     | `scale(0.985)` + `--chk-primary-active`; `.chk-focus` dual ring   | `disabled`: `opacity-50`, `cursor-not-allowed`; `loading`: `aria-busy` + `<ChakraSpinner>` |
| **`ChakraButton` (`surface`)** | `--chk-primary-soft` bg, `1px` `--chk-primary-border`, `--chk-primary-ink-soft` ink | Deepens fill to `--chk-primary-soft-hover` + strong teal border | `scale(0.985)` press + `--chk-shadow-focus`                       | Maintains `>= 6.73:1` Light and `>= 9.20:1` Dark contrast across rest and hover            |
| **`ChakraButton` (`subtle`)**  | `--chk-primary-soft` bg, transparent border, `--chk-primary-ink-soft` ink           | Smooth shift to `--chk-primary-soft-hover` (`110ms`)            | `scale(0.985)` + crisp dual-offset teal focus ring                | Low-noise emphasis ideal for inline popover and table actions                              |
| **`ChakraButton` (`outline`)** | Transparent bg, `1px` `--chk-primary-border-strong`, `--chk-primary-ink` label      | Washes interior with `--chk-primary-soft`                       | `scale(0.985)` + `--chk-shadow-focus`                             | Crisp hit boundary preserved cleanly in both Zinc polarities                               |
| **`ChakraInput`**              | `--chk-bg-surface`, `1px` `--chk-border-strong`, `--chk-radius-sm`                  | Border subtly tightens toward `--chk-border-focus`              | `--chk-border-focus` + `--chk-shadow-focus`                       | `.chk-input-error` applies `--chk-danger` edge + `--chk-shadow-danger` + `role="alert"`    |
| **`ChakraDrawer` / `Popover`** | Closed (`data-state="closed"`), trigger shows `aria-expanded="false"`               | Trigger highlights via recipe hover state                       | Opens with `chk-drawer-in` (`220ms`) / `chk-popover-in` (`160ms`) | Supports `Escape` key and scrim/close dismissal with zero focus loss                       |

### Motion Choreography

| Token / Keyframe                     | Timing & Curve                                                  | Role                                                                      |
| :----------------------------------- | :-------------------------------------------------------------- | :------------------------------------------------------------------------ |
| `--chk-dur-fast` + `.chk-ctrl`       | `110ms` `--chk-ease-standard` (`cubic-bezier(0.16, 1, 0.3, 1)`) | Recipe hover shifts, `scale(0.985)` press depression, switch knob glide   |
| `--chk-dur-base` + `chk-popover-in`  | `160ms` `--chk-ease-standard`                                   | Anchored Popover `-4px` subtle scale reveal, segmented tab transitions    |
| `--chk-dur-drawer` + `chk-drawer-in` | `220ms` `--chk-ease-standard`                                   | Accessible slide-over Drawer horizontal entrance from right viewport edge |
| `chk-spin` / `chk-shimmer`           | `650ms` linear / `1350ms` ease                                  | Async button spinner and accessible recipe table skeleton bars            |

All transitions, press scale transforms, and keyframe animations collapse cleanly to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every rendered foreground/background pair across Light (`:root`) and Dark (`.dark`) — including hover transitions, `surface`/`subtle` soft badges, muted metadata on subtle/hover wells, and destructive actions — is mathematically verified to exceed WCAG 2.1 AA (`>= 4.5:1`):

- **Why Chakra Teal `#319795` & `#0D9488` Are Calibrated for Text-Bearing Controls**:
  - Classic Chakra Teal (`--chk-teal-heritage` `#319795`) scores `3.51:1` against `#FFFFFF`, and Chakra v3 `teal.600` (`--chk-teal-600` `#0D9488`) scores `3.74:1` against `#FFFFFF`. Both comfortably pass WCAG 2.1 non-text graphics (`>= 3.0:1`) for brand marks, progress indicators, active borders, and focus rings (`--chk-brand-accent` / `--chk-border-focus`), yet fall beneath the `4.5:1` requirement for normal UI labels.
  - Therefore, Light-mode `solid` primary buttons step cleanly one stop deeper on the identical Chakra Teal scale to `--chk-primary` (`#0F766E`, **`5.47:1` AA** with `#FFFFFF`), deepen on hover to `--chk-primary-hover` (`#115E59`, **`7.58:1` AAA**), and press to `--chk-primary-active` (`#134E4A`, **`9.48:1` AAA**).
  - Light-mode `subtle` and `surface` recipes pair `--chk-primary-ink-soft` (`#115E59`) over `--chk-primary-soft` (`#F0FDFA`, **`7.27:1` AAA**) and hover over `--chk-primary-soft-hover` (`#CCFBF1`, **`6.73:1` AA+**).
- **Dark Mode (`#09090B` / `#111114` / `#18181B`) Polarity Calibration**:
  - In `.dark`, `--chk-primary` elevates to luminous `teal.400` (`#2DD4BF`) paired exclusively with deep obsidian-teal `--chk-ink-on-primary` (`#042F2E`) for **`7.77:1` AAA** (`9.78:1` on hover `#5EEAD4`, `5.81:1` on active `#14B8A6`).
  - Dark `outline` and `ghost` triggers render `--chk-primary-ink` (`#2DD4BF`) at **`10.69:1`** over `#09090B` and **`10.13:1`** over `#111114`. Dark `subtle` and `surface` recipes pair `--chk-primary-ink-soft` (`#5EEAD4`) over `--chk-primary-soft` (`#0D2B2A`, **`10.17:1` AAA**) and hover over `--chk-primary-soft-hover` (`#113534`, **`9.29:1` AAA**).
- **Zinc Neutral Ink Verification**:
  - Light: `--chk-ink` (`#18181B`) on `#FFFFFF` = **`17.72:1`**, on `#FAFAFA` = **`16.97:1`**; `--chk-ink-secondary` (`#3F3F46`) on `#FAFAFA` = **`10.01:1`**; `--chk-ink-muted` (`#52525B`) on `#FFFFFF` = **`7.73:1`**, on `#FAFAFA` = **`7.41:1`**, on `#F4F4F5` = **`7.03:1`**, on `#E4E4E7` = **`6.09:1`**.
  - Dark: `--chk-ink` (`#FAFAFA`) on `#09090B` = **`19.06:1`**, on `#111114` = **`18.06:1`**, on `#18181B` = **`16.97:1`**; `--chk-ink-secondary` (`#D4D4D8`) on `#18181B` = **`11.99:1`**; `--chk-ink-muted` (`#A1A1AA`) on `#111114` = **`7.35:1`**, on `#18181B` = **`6.91:1`**, on `#27272A` = **`5.81:1`**.
- **Semantic Status Pairs**:
  - Success (`4.79:1` L / `8.96:1` D), Warning (`6.84:1` L / `9.48:1` D), Danger soft (`5.91:1` L / `8.83:1` D), Solid Danger CTA (`6.47:1` rest / `8.16:1` L hover / `4.83:1` D hover), Cyan (`5.15:1` L / `10.39:1` D), and Purple (`6.48:1` L / `8.88:1` D).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** render `#FFFFFF` button text on Dark-mode `--chk-primary` (`#2DD4BF`, only `1.94:1`) or on raw Light `#319795` / `#0D9488` (`3.51–3.74:1`) — always pair solid fills with `--chk-primary` + `--chk-ink-on-primary` (`5.47:1` Light / `7.77:1` Dark).
2. **NEVER** flatten `.dark` mode into single-plane `#000000` or erase the `#09090B` → `#111114` → `#18181B` Zinc surface ladder that gives Drawers and Popovers crisp architectural separation.
3. **NEVER** collapse all interactive triggers into identical solid teal buttons — enforce Chakra v3's composable `solid` / `subtle` / `surface` / `outline` hierarchy so primary actions, drawer toggles, and quiet toolbar controls remain visually distinct.
4. **NEVER** hide keyboard focus rings with `outline-none` without applying `.chk-focus` (`--chk-shadow-focus`), and never omit `aria-invalid` / `role="alert"` on invalid form inputs or `role="dialog"` on Drawers.
5. **NEVER** use `--chk-ink-disabled` (`#A1A1AA` Light / `#52525B` Dark) for readable timestamps, table headers, or helper descriptions — always use `--chk-ink-muted` (`>= 5.81:1`).
6. **NEVER** hardcode literal polarity-breaking hex values inside interactive scenes or leave tables without `overflow-x-auto` and `min-w-0` flex/grid guards, which break `390px` viewports.
7. **NEVER** embed official Chakra UI lightning logos or trademarks, and never let Simplified Chinese documentation fall back to Songti serif typefaces.
