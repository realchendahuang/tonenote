# DESIGN.md — shadcn/ui Zinc & New-York System (Clean-Room Specification)

> Unofficial clean-room open-source token study normalized from **shadcn/ui (`github.com/shadcn-ui/ui` & `ui.shadcn.com`, MIT)** targeting the **Zinc** neutral base palette and the refined **New-York** style specification. Captures the monochromatic clarity and composable ownership ethos that reshaped modern React application interfaces: cool Tailwind Zinc surface stratification (`#FFFFFF` / `#FAFAFA` / `#F4F4F5` Light ↔ `#09090B` / `#18181B` / `#27272A` Dark), inverted pure-ink primary actions (`#18181B` on Light ↔ `#FAFAFA` on Dark), crisp `1px` structural hairlines, disciplined `6px`/`8px` New-York border geometry, and signature application ergonomics anchored by **Command (`⌘K`)**, **DataTable**, and **Sheet** drawers. All scenes illustrate the fictional clean-room copy-paste component studio **RegistryKit (组件积木仓)** with zero shadcn/ui trademarks.

---

## 1. Philosophy & Visual Thesis: Composable Monochromatic Discipline

Modern web applications frequently suffer from two opposite failure modes: either an unopinionated utility soup where every card invents its own border radius and gray shade, or an overly branded black-box component package whose flashy primary gradients and thick shadows fight the user's own data.

**shadcn/ui (Zinc · New-York)** resolved that tension by introducing two deeply intertwined ideas: **architectural ownership of source code** (copy-paste composable primitives rather than opaque dependency wrappers) and a **monochromatic semantic visual system** built around Tailwind's cool **Zinc** scale. Every visual decision serves legibility, scan speed, and effortless adaptability across real-world B2B dashboards, admin tables, developer portals, and productivity apps:

1. **Zero-Noise Monochromatic Zinc Neutrality**:
   - Rather than anchoring buttons and navigation in a loud brand hue, the Zinc palette treats **ink and paper contrast** as the primary design signal.
   - In Light mode, pure white cards (`--shd-bg-card` `#FFFFFF`) sit over pure or micro-tinted zinc canvases (`--shd-bg` `#FFFFFF` / `--shd-bg-subtle` `#FAFAFA`), with `--shd-bg-muted` (`#F4F4F5`) softly delineating recessed wells, table headers, tab tracks, and command selections.
   - In Dark mode, surfaces invert cleanly into deep neutral obsidian (`--shd-bg` `#09090B`), Zinc-900 elevated cards and slide-over sheets (`--shd-bg-card` / `--shd-bg-popover` `#18181B`), and Zinc-800 borders and secondary pills (`--shd-border` / `--shd-bg-muted` `#27272A`). Unlike pitch-black crosshair marketing layouts, Zinc's subtle cool charcoal steps prevent halation during multi-hour dashboard work.
2. **Inverted Pure-Ink Primary Actions**:
   - The hallmark visual signature of shadcn/ui Zinc is the **inverted monochrome CTA**: `--shd-primary` (`#18181B` Zinc-900) carrying `--shd-ink-on-primary` (`#FAFAFA` Zinc-50) in Light mode (`16.97:1` AAA), flipping completely in Dark mode to `--shd-primary` (`#FAFAFA` Zinc-50) carrying `--shd-ink-on-primary` (`#09090B` Zinc-950, `19.06:1` AAA).
   - Because primary actions achieve maximum achromatic contrast without saturated paint, users immediately recognize the decisive commit action in a dialog, form, or toolbar—while restrained semantic status colors (`--shd-success-ink`, `--shd-warning-ink`, `--shd-info-ink`, `--shd-danger`) remain visually salient without ever turning the interface into a rainbow.
3. **New-York Optical Density & 1px Hairline Craft**:
   - Compared against looser consumer kits, the **New-York** style tightens vertical rhythm (`32px`/`36px` compact button heights, `13px`–`14px` control typography), favors crisp `6px` (`--shd-radius-md`) interactive controls inside `8px`–`12px` (`--shd-radius-lg` / `--shd-radius-xl`) cards, and pairs `1px` `--shd-border` hairlines (`#E4E4E7` Light / `#27272A` Dark) with a barely perceptible `--shd-shadow-xs` lift (`0 1px 2px 0 rgba(9, 9, 11, 0.05)`).
   - Surfaces feel tactile and engineered without heavy blur shadows, glassmorphism gimmicks, or decorative grid crosshairs.
4. **Application-First Ergonomics (`⌘K` Command, DataTable & Sheet)**:
   - While marketing systems emphasize hero typography and decorative architectural lines, shadcn/ui Zinc is iconic specifically for **dense interactive application patterns**:
     - **Command (`⌘K`) Dialog**: Centered, keyboard-first search and action palette with grouped headings, highlighted active row (`--shd-bg-accent`), and right-aligned `<kbd>` shortcut chips.
     - **Faceted DataTable**: Bordered `8px` container with crisp horizontal `1px` dividers, sortable column headers, checkbox multi-selection with contextual bulk toolbar, and filterable status chips.
     - **Slide-Over Sheet**: Right-docked inspection and editing drawer (`--shd-bg-popover` + `--shd-shadow-sheet` over `--shd-scrim`) allowing deep record edits without losing table context.

---

## 2. Color & Surface Hierarchy (`tokens.css` Canonical Map)

Every neutral step in the 11-stop Tailwind Zinc ladder, every semantic surface plane, every inverted action pair, and every WCAG 2.1 AA calibrated status accent in `tokens.css` is specified below across Light (`:root`) and Dark (`.dark`) polarities.

| Semantic Role                       | Token (`tokens.css`)                                                                  | Light (`:root`)                               | Dark (`.dark`)                                | Zinc & New-York Application Usage                                                               |
| :---------------------------------- | :------------------------------------------------------------------------------------ | :-------------------------------------------- | :-------------------------------------------- | :---------------------------------------------------------------------------------------------- |
| **Zinc 50 & 100 Stops**             | `--shd-zinc-50` / `--shd-zinc-100`                                                    | `#fafafa` / `#f4f4f5`                         | `#fafafa` / `#f4f4f5`                         | Reference Light canvas tint (`50`), Light muted wells (`100`), Dark inverted CTA fill (`50`)    |
| **Zinc 200 & 300 Stops**            | `--shd-zinc-200` / `--shd-zinc-300`                                                   | `#e4e4e7` / `#d4d4d8`                         | `#e4e4e7` / `#d4d4d8`                         | Light card hairlines (`200`), Light input borders (`300`), Dark secondary ink (`300`)           |
| **Zinc 400 & 500 Stops**            | `--shd-zinc-400` / `--shd-zinc-500`                                                   | `#a1a1aa` / `#71717a`                         | `#a1a1aa` / `#71717a`                         | Dark muted foreground (`400`, `>= 5.81:1`), disabled control glyph ink (`500`)                  |
| **Zinc 600 & 700 Stops**            | `--shd-zinc-600` / `--shd-zinc-700`                                                   | `#52525b` / `#3f3f46`                         | `#52525b` / `#3f3f46`                         | Light AA-calibrated muted ink (`600`), Light secondary copy (`700`), Dark strong border (`700`) |
| **Zinc 800, 900 & 950 Stops**       | `--shd-zinc-800` / `--shd-zinc-900` / `--shd-zinc-950`                                | `#27272a` / `#18181b` / `#09090b`             | `#27272a` / `#18181b` / `#09090b`             | Dark borders & muted (`800`), Light CTA & Dark card (`900`), Light ink & Dark canvas (`950`)    |
| **Root Application Canvas**         | `--shd-bg` / `--shd-bg-canvas`                                                        | `#ffffff` / `#ffffff`                         | `#09090b` / `#09090b`                         | Primary application shell canvas providing clean maximum contrast polarity                      |
| **Subtle Sidebar / Band Surface**   | `--shd-bg-subtle`                                                                     | `#fafafa`                                     | `#111114`                                     | Softly stepped sidebar chrome, secondary page bands, and code viewer troughs                    |
| **Card & Panel Container**          | `--shd-bg-card`                                                                       | `#ffffff`                                     | `#18181b`                                     | Default `8px`/`12px` New-York cards, DataTable shells, and authentication panels                |
| **Popover, Command & Sheet**        | `--shd-bg-popover`                                                                    | `#ffffff`                                     | `#18181b`                                     | Elevated `⌘K` Command dialog, dropdown menus, and right-hand slide-over Sheets                  |
| **Muted Well & Tab Track**          | `--shd-bg-muted`                                                                      | `#f4f4f5`                                     | `#27272a`                                     | Segmented tab rails, table header bands, `<kbd>` chips, and loading skeleton bars               |
| **Interactive Accent & Row Hover**  | `--shd-bg-accent` / `--shd-bg-hover`                                                  | `#f4f4f5` / `#f4f4f5`                         | `#27272a` / `#27272a`                         | Highlighted Command item, DataTable hovered row, ghost button hover surface                     |
| **Dialog & Sheet Backdrop**         | `--shd-scrim`                                                                         | `rgba(9, 9, 11, 0.42)`                        | `rgba(0, 0, 0, 0.68)`                         | Dimmed overlay scrim isolating active `⌘K` Command dialogs and Sheet drawers                    |
| **Inverted Primary CTA Fill**       | `--shd-primary`                                                                       | `#18181b`                                     | `#fafafa`                                     | Signature pure-ink primary button, active switch track, and checked checkbox fill               |
| **Primary Hover & Active Fill**     | `--shd-primary-hover` / `--shd-primary-active`                                        | `#27272a` / `#09090b`                         | `#e4e4e7` / `#d4d4d8`                         | Tactile state shifts maintaining `>= 13.46:1` AAA contrast on primary controls                  |
| **Ink on Primary CTA**              | `--shd-ink-on-primary`                                                                | `#fafafa`                                     | `#09090b`                                     | High-legibility inverted foreground text and checkmark icon inside `--shd-primary`              |
| **Secondary Button Fill & Hover**   | `--shd-secondary` / `--shd-secondary-hover`                                           | `#f4f4f5` / `#e4e4e7`                         | `#27272a` / `#3f3f46`                         | Low-emphasis tonal button fill and neutral badge container                                      |
| **Ink on Secondary Fill**           | `--shd-ink-on-secondary`                                                              | `#18181b`                                     | `#fafafa`                                     | Crisp label ink over `--shd-secondary` and `--shd-secondary-hover` (`>= 10.01:1`)               |
| **Primary & Secondary Content Ink** | `--shd-ink` / `--shd-ink-secondary`                                                   | `#09090b` / `#3f3f46`                         | `#fafafa` / `#d4d4d8`                         | Headings, primary table cells, body paragraphs, and descriptive RFC prose                       |
| **Muted & Disabled Ink**            | `--shd-ink-muted` / `--shd-ink-disabled`                                              | `#52525b` / `#71717a`                         | `#a1a1aa` / `#71717a`                         | Column captions, timestamps, helper text (`>= 5.81:1` everywhere); disabled state ink           |
| **Hairline Borders & Input Edge**   | `--shd-border` / `--shd-border-strong` / `--shd-input`                                | `#e4e4e7` / `#d4d4d8` / `#d4d4d8`             | `#27272a` / `#3f3f46` / `#3f3f46`             | `1px` card frames, horizontal table separators, outline button & text input borders             |
| **Keyboard Focus Ring Color**       | `--shd-ring`                                                                          | `#18181b`                                     | `#d4d4d8`                                     | High-visibility keyboard focus halo ring paired with `--shd-shadow-focus`                       |
| **Destructive Solid Action**        | `--shd-danger` / `--shd-danger-hover` / `--shd-ink-on-danger`                         | `#dc2626` / `#b91c1c` / `#ffffff`             | `#b91c1c` / `#dc2626` / `#ffffff`             | Irreversible delete buttons and bulk purge actions (`>= 4.83:1` in rest & hover)                |
| **Destructive Soft Status**         | `--shd-danger-ink` / `--shd-danger-soft` / `--shd-danger-border`                      | `#b91c1c` / `#fef2f2` / `#fecaca`             | `#fca5a5` / `#2a1215` / `#7f1d1d`             | Inline validation alerts, failed CI badges, and error banners (`>= 5.91:1`)                     |
| **Emerald Success Status**          | `--shd-success` / `--shd-success-ink` / `--shd-success-soft` / `--shd-success-border` | `#059669` / `#047857` / `#ecfdf5` / `#a7f3d0` | `#10b981` / `#6ee7b7` / `#0d261e` / `#065f46` | Published block badges, passing checks, and save confirmation toasts (`>= 5.21:1`)              |
| **Amber Warning Status**            | `--shd-warning` / `--shd-warning-ink` / `--shd-warning-soft` / `--shd-warning-border` | `#d97706` / `#92400e` / `#fffbeb` / `#fde68a` | `#f59e0b` / `#fcd34d` / `#291d0a` / `#78350f` | Deprecation notices, in-review flags, and draft registry alerts (`>= 6.84:1`)                   |
| **Sky Info Status**                 | `--shd-info` / `--shd-info-ink` / `--shd-info-soft` / `--shd-info-border`             | `#0284c7` / `#0369a1` / `#f0f9ff` / `#bae6fd` | `#38bdf8` / `#7dd3fc` / `#0c2233` / `#075985` | Schema sync notes, CLI update indicators, and informational badges (`>= 5.57:1`)                |
| **New-York Radii & Elevation**      | `--shd-radius-md` / `--shd-radius-lg` / `--shd-shadow-xs` / `--shd-shadow-dialog`     | `6px` / `8px` / subtle `1px` lift             | `6px` / `8px` / crisp dark ring               | Disciplined control geometry, card elevation, and modal/Sheet depth hierarchy                   |

### Surface Layering Rules

1. **Three-Plane Restraint**: Avoid stacking more than three neutral elevation steps inside a single viewport. In Light mode, pair `--shd-bg-subtle` (`#FAFAFA`) shell chrome with `--shd-bg-card` (`#FFFFFF`) cards and `--shd-bg-muted` (`#F4F4F5`) inset wells. In Dark mode, pair `--shd-bg` (`#09090B`) shell canvas with `--shd-bg-card` (`#18181B`) cards and `--shd-bg-muted` (`#27272A`) controls.
2. **Borders Carry Structure, Shadows Whisper**: Every card, popover, Command dialog, and Sheet relies first on a crisp `1px solid var(--shd-border)` edge. Shadows (`--shd-shadow-xs`, `--shd-shadow-sm`, `--shd-shadow-dialog`, `--shd-shadow-sheet`) exist only to gently separate interactive controls and floating overlays—never to replace clear structural borders.

---

## 3. Typography & CJK Discipline

shadcn/ui Zinc relies on clean neutral grotesque typography where hierarchy comes from disciplined weight (`400` / `500` / `600` / `700`), negative display tracking, and crisp ink separation (`--shd-ink` vs `--shd-ink-muted`), rather than oversized ornamental fonts:

- **Application Sans (`--shd-font-sans`)**: `"Geist", "Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Geist and Inter's crisp neo-grotesque proportions keep dense Blocks, DataTables, form labels, and Sheet headers sharp down to `12px`, while PingFang SC and Noto Sans SC guarantee geometric stroke harmony for Simplified Chinese without ever falling back to serif Songti glyphs.
- **Registry & Shortcut Monospace (`--shd-font-mono`)**: `"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Used exclusively for CLI installation commands (`npx registrykit@latest add`), `components.json` blocks, task/record IDs (`BLK-1042`), token variable names, and `<kbd>` shortcut badges (`⌘K`, `ESC`, `↵`). Combine with `.shd-tabular` (`font-variant-numeric: tabular-nums`) on every numeric column, row counter, and pagination metric.

| Typographic Role               | Font Stack        | Size / Weight         | Line Height | Tracking   | shadcn/ui Zinc Interface Usage                                     |
| :----------------------------- | :---------------- | :-------------------- | :---------- | :--------- | :----------------------------------------------------------------- |
| **Page / Portal Headline**     | `--shd-font-sans` | `24px–32px` / `700`   | `1.15`      | `-0.03em`  | Registry hero headlines, primary workspace page titles             |
| **Card & Sheet Title**         | `--shd-font-sans` | `15px–18px` / `600`   | `1.32`      | `-0.02em`  | `<ShadcnCard>` headers, Sheet drawer titles, auth form titles      |
| **Section & Group Heading**    | `--shd-font-sans` | `13px–14px` / `600`   | `1.4`       | `-0.01em`  | Subsection headers, RFC thread titles, form fieldsets              |
| **Body & Table Cell Copy**     | `--shd-font-sans` | `13px–14px` / `400`   | `1.55–1.65` | `0`        | DataTable rows, card descriptions, RFC commentary, helper copy     |
| **Control & Button Label**     | `--shd-font-sans` | `12px–13.5px` / `500` | `1.35`      | `-0.005em` | New-York compact buttons, filter facets, tab triggers, form labels |
| **Micro Caption & Table Head** | `--shd-font-sans` | `11.5px–12px` / `500` | `1.4`       | `0.01em`   | Table column headers, Command group titles, badge captions         |
| **CLI, Schema & Keycaps**      | `--shd-font-mono` | `11px–12.5px` / `500` | `1.45`      | `0`        | Package commands, `components.json` preview, record IDs, `⌘K` caps |

### Bilingual CJK Typography Contract

1. **Generous Line Leading for Multi-Line Chinese**: Maintain `1.6`–`1.68` line-height on multi-line Simplified Chinese RFC notes, empty-state explanations, and Sheet descriptions so dense CJK glyphs stay breathable next to inline monospace code chips.
2. **Half-Width CJK/Latin Spacing**: Insert clean spaces around Latin terms, CLI flags, and numbers embedded in Chinese prose (for example, `支持 ⌘K 全局指令与 Sheet 抽屉`, `亮暗双极对比度 >= 5.81:1`). Never apply CSS `italic` styling to Simplified Chinese characters.
3. **Compact Action Copy**: Keep New-York button, tab, and facet filter labels brief (`2–5` Chinese characters or `1–3` English words) with `whitespace-nowrap` so toolbar rows wrap cleanly without awkward vertical text breaks on `390px` screens.
4. **Never Dim Readable Labels to Zinc-500 on Muted Surfaces**: Keep all readable metadata on `--shd-ink-muted` (`#52525B` Light / `#A1A1AA` Dark) rather than `--shd-ink-disabled` (`#71717A`), guaranteeing effortless legibility on white, subtle, and muted fills alike.

---

## 4. Layout Rhythm, Geometry & 390px Safety

shadcn/ui Zinc organizes complex application screens with calm vertical rhythm, `4px`-grid spacing, and strict New-York radius consistency:

1. **New-York Border Radius Ladder**:
   - `--shd-radius-sm` (`4px`): Inline `<kbd>` shortcut keycaps, checkboxes, tiny status tags, and code chips.
   - `--shd-radius-md` (`6px`): Canonical default for New-York buttons (`h-8` / `h-9`), text inputs, segmented tab triggers, and Command list items.
   - `--shd-radius-lg` (`8px`): Standard `<ShadcnCard>`, DataTable outer frames, alert callouts, and code preview panels.
   - `--shd-radius-xl` (`12px`): Elevated `⌘K` Command modal dialogs, auth showcase containers, and hero feature frames.
   - `--shd-radius-pill` (`9999px`): Switch tracks, pill badges, and circular status dots.
2. **Toolbar & DataTable Rhythm**:
   - Application workbenches open with a compact sticky header (`52px`–`56px`) anchored by `--shd-border`, holding the workspace mark, quick navigation, and a prominent `⌘K` search trigger button showing `<ShadcnKbd>⌘K</ShadcnKbd>`.
   - Below the header, KPI summary cards sit in a balanced `grid-cols-2 lg:grid-cols-4` strip (`12px`–`16px` gap), followed by the faceted toolbar (search input + status filter pills + view actions) and the `1px`-bordered DataTable card.
   - Selecting rows reveals a compact contextual bulk action bar pinned cleanly inside the DataTable header without causing jarring page-level layout shifts.
3. **Sheet Drawer & Command Dialog Containment**:
   - The `⌘K` Command modal centers cleanly over `--shd-scrim` with a `max-w-lg` frame (`calc(100% - 2rem)` on mobile so it never touches viewport edges), separating its search input from grouped scrollable actions with a single `1px` `--shd-border` divider.
   - The right-docked Sheet uses `w-full max-w-md` (`100%` width on `390px` mobile, `448px` drawer on desktop) so mobile users edit records comfortably without horizontal overflow.
4. **390px / 540px Responsive Safety Checklist**:
   - Every scene wrapper enforces `min-h-full w-full overflow-x-hidden`.
   - Every flex and CSS grid child that contains text, monospace paths, or code blocks applies `min-w-0` so long tokens truncate or wrap cleanly rather than widening the viewport.
   - Every DataTable and code block resides inside an explicit `overflow-x-auto` container with predictable column widths and `whitespace-nowrap` action buttons.
   - Faceted filter rows, package-manager tabs, and button clusters always use `flex-wrap` with `gap-2` so narrow viewports never clip interactive controls.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`RegistryKitMark`**: Clean-room geometric stacked-block mark rendered via `--shd-primary` and `--shd-ink-on-primary` (zero shadcn/ui trademarks).
- **`ShadcnButton`**: All six canonical shadcn/ui variants — `default` (inverted pure-ink primary), `secondary`, `outline`, `ghost`, `destructive`, and `link` — across `xs | sm | md | lg | icon` sizes, complete with `loading` (`<ShadcnSpinner>`), `disabled`, `.shd-ctrl` smooth transitions, and `.shd-focus` keyboard rings.
- **`ShadcnBadge`**: Crisp pill and `6px` badges across `default`, `secondary`, `outline`, `destructive`, `success`, `warning`, and `info` tones calibrated for both polarities.
- **`ShadcnCard`**, **`ShadcnSeparator`**, **`ShadcnInput`**, **`ShadcnSwitch`**, **`ShadcnCheckbox`**, **`ShadcnTabs`**, **`ShadcnKbd`**, **`ShadcnAlert`**, and **`ShadcnSkeleton`**: Full accessible New-York form and feedback primitives with `aria-invalid`, `role="alert"`, `.shd-input-error`, and `.shd-skeleton`.
- **`ShadcnCommandDialog`** & **`ShadcnSheet`**: First-class composable interactive overlays providing live filtered `⌘K` command execution and right-side slide-over inspection with Escape-key dismissal and scrim backdrop clicks.

### Interactive Variant & State Matrix

| Component                          | Default State                                                                             | Hover State                                                            | Active / Focus-Visible                                            | Disabled / Loading / Error                                                                 |
| :--------------------------------- | :---------------------------------------------------------------------------------------- | :--------------------------------------------------------------------- | :---------------------------------------------------------------- | :----------------------------------------------------------------------------------------- |
| **`ShadcnButton` (`default`)**     | `--shd-primary` fill, `--shd-ink-on-primary` ink, `--shd-shadow-xs`, `6px`                | Transitions to `--shd-primary-hover` (`110ms`, `.shd-ctrl`)            | `--shd-primary-active` + `--shd-shadow-focus` (`2px` offset ring) | `disabled`: `opacity-50`, `cursor-not-allowed`; `loading`: `aria-busy` + `<ShadcnSpinner>` |
| **`ShadcnButton` (`secondary`)**   | `--shd-secondary` fill, `--shd-ink-on-secondary` ink, borderless                          | Shifts smoothly to `--shd-secondary-hover` (`13.96:1` L / `10.01:1` D) | `.shd-focus` crisp Zinc ring                                      | Secondary tonal actions in Sheets & card footers                                           |
| **`ShadcnButton` (`outline`)**     | `--shd-bg-card` surface, `1px` `--shd-input` hairline, `--shd-ink` ink, `--shd-shadow-xs` | Soft wash to `--shd-bg-hover` (`#F4F4F5` L / `#27272A` D)              | `.shd-focus` ring + sharp border                                  | Toolbar triggers, `⌘K` search launcher, facet buttons                                      |
| **`ShadcnButton` (`ghost`)**       | Transparent bg, `--shd-ink` ink, zero border                                              | Illuminates softly in `--shd-bg-hover`                                 | `.shd-focus` keyboard ring                                        | Row actions, close icons, lightweight table controls                                       |
| **`ShadcnButton` (`destructive`)** | `--shd-danger` fill, `--shd-ink-on-danger` (`#FFFFFF`), `--shd-shadow-xs`                 | Shifts to `--shd-danger-hover` (`6.47:1` L / `4.83:1` D)               | `.shd-focus` ring                                                 | Bulk delete & irreversible purge triggers                                                  |
| **`ShadcnInput`**                  | `--shd-bg-card` bg, `1px` `--shd-input` border, `6px` radius, `--shd-shadow-xs`           | Border sharpens to `--shd-border-strong`                               | `--shd-ring` border + `--shd-shadow-focus`                        | `.shd-input-error` (`--shd-danger` border + `--shd-shadow-danger`) + `role="alert"`        |
| **`ShadcnCommandDialog`**          | Centered `--shd-bg-popover`, `1px` `--shd-border`, `--shd-shadow-dialog`, `12px`          | Row highlights in `--shd-bg-accent` (`--shd-ink` label)                | `shd-dialog-in` (`160ms`) entrance; `ESC` closes                  | Empty query displays calm monochrome no-results message                                    |
| **`ShadcnSheet`**                  | Right-docked `--shd-bg-popover`, left `1px` `--shd-border`, `--shd-shadow-sheet`          | Scrollable body with sticky header & footer                            | `shd-sheet-in` (`200ms`) slide-in over `--shd-scrim`              | Backdrop click or `ESC` cleanly dismisses drawer                                           |

### Motion Choreography

| Token / Keyframe                     | Timing & Curve                                             | Role                                                                  |
| :----------------------------------- | :--------------------------------------------------------- | :-------------------------------------------------------------------- |
| `--shd-dur-fast` + `.shd-ctrl`       | `110ms` `--shd-ease-out` (`cubic-bezier(0.16, 1, 0.3, 1)`) | Instant hover washes, border focus snaps, checkbox & switch toggles   |
| `--shd-dur-dialog` + `shd-dialog-in` | `160ms` `--shd-ease-out`                                   | `⌘K` Command dialog subtle `6px` vertical + `0.985 -> 1` scale reveal |
| `--shd-dur-sheet` + `shd-sheet-in`   | `200ms` `--shd-ease-out`                                   | Right-aligned Sheet inspector crisp horizontal `18px` slide-in        |
| `shd-spin` / `shd-shimmer`           | `650ms` linear / `1300ms` ease-in-out                      | Async submit button spinner and calm DataTable skeleton placeholders  |

All transitions and keyframe animations collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`, honoring vestibular accessibility without breaking interactive state visibility.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every rendered foreground/background pair across Light (`:root`) and Dark (`.dark`) — including inverted primary CTAs, hover states, muted table headers over muted wells, and all semantic status badges — has been mathematically verified against WCAG 2.1 AA (`>= 4.5:1` normal text):

- **Inverted Pure-Ink Primary & Secondary CTA Verification**:
  - **Light Primary**: `--shd-ink-on-primary` (`#FAFAFA`) on `--shd-primary` (`#18181B`) = **`16.97:1` (AAA)**; on `--shd-primary-hover` (`#27272A`) = **`14.27:1` (AAA)**; on `--shd-primary-active` (`#09090B`) = **`19.06:1` (AAA)**.
  - **Dark Primary**: `--shd-ink-on-primary` (`#09090B`) on `--shd-primary` (`#FAFAFA`) = **`19.06:1` (AAA)**; on `--shd-primary-hover` (`#E4E4E7`) = **`15.68:1` (AAA)**; on `--shd-primary-active` (`#D4D4D8`) = **`13.46:1` (AAA)**.
  - **Secondary Buttons**: Light `--shd-ink-on-secondary` (`#18181B`) on `--shd-secondary` (`#F4F4F5`) = **`16.12:1`** and on `--shd-secondary-hover` (`#E4E4E7`) = **`13.96:1`**. Dark `--shd-ink-on-secondary` (`#FAFAFA`) on `--shd-secondary` (`#27272A`) = **`14.27:1`** and on `--shd-secondary-hover` (`#3F3F46`) = **`10.01:1`**.
- **Zinc Surface & Muted Text Ladder Verification**:
  - **Light Mode**: `--shd-ink` (`#09090B`) on `--shd-bg` (`#FFFFFF`) = **`19.90:1`**, on `--shd-bg-subtle` (`#FAFAFA`) = **`19.06:1`**, on `--shd-bg-muted` (`#F4F4F5`) = **`18.10:1`**. `--shd-ink-secondary` (`#3F3F46`) on `--shd-bg-muted` = **`9.50:1`**. Critically, calibrating `--shd-ink-muted` to Zinc-600 (`#52525B`) instead of raw Zinc-500 (`#71717A`) achieves **`7.73:1`** on `#FFFFFF`, **`7.03:1`** on `#F4F4F5`, and **`6.09:1`** even on `#E4E4E7` hovered secondary chips.
  - **Dark Mode**: `--shd-ink` (`#FAFAFA`) on `--shd-bg` (`#09090B`) = **`19.06:1`**, on `--shd-bg-card` (`#18181B`) = **`16.97:1`**, on `--shd-bg-muted` (`#27272A`) = **`14.27:1`**. `--shd-ink-secondary` (`#D4D4D8`) on `--shd-bg-muted` = **`10.08:1`**. `--shd-ink-muted` (`#A1A1AA`) achieves **`7.76:1`** on `#09090B`, **`6.91:1`** on `#18181B`, and **`5.81:1`** on `#27272A`.
- **Semantic Status & Destructive Verification**:
  - **Destructive Solid**: `#FFFFFF` on `#DC2626` = **`4.83:1` (AA)** and on `#B91C1C` = **`6.47:1` (AA+)** across both Light (rest `#DC2626` / hover `#B91C1C`) and Dark (rest `#B91C1C` / hover `#DC2626`).
  - **Soft Status Badges**: Danger (`5.91:1` L / `9.25:1` D), Success (`5.21:1` L / `10.49:1` D), Warning (`6.84:1` L / `11.43:1` D), and Info (`5.57:1` L / `9.75:1` D) — every single badge and inline alert cleanly exceeds WCAG 2.1 AA without visual glare.
- **Polarity Separation Check**: Light canvas (`#FFFFFF`, relative luminance `1.000`) and Dark canvas (`#09090B`, relative luminance `0.002`) deliver near-maximal polarity clarity while preserving soft inner hierarchy via `#FAFAFA`/`#F4F4F5` and `#18181B`/`#27272A`.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** replace inverted pure-ink Zinc primary buttons (`#18181B` Light / `#FAFAFA` Dark) with generic purple-blue AI gradients or glowing neon fills — chromatic accents belong strictly to status badges, chart data, and destructive warnings.
2. **NEVER** reuse raw Zinc-500 (`#71717A`) as readable muted text over `--shd-bg-muted` (`#F4F4F5`), which dips to `4.40:1` below WCAG 2.1 AA — always bind readable muted labels, placeholders, and table headers to `--shd-ink-muted` (`#52525B` Light / `#A1A1AA` Dark).
3. **NEVER** conflate `shadcn-zinc` with pure-black marketing crosshair grids (`+` vertex ornaments, zero-radius wireframe hero chrome). Keep this system unmistakably grounded in composable New-York application UI: `6px`/`8px` radii, subtle `--shd-shadow-xs` lift, `⌘K` Command dialogs, faceted DataTables, and right-aligned Sheet drawers.
4. **NEVER** hardcode literal `#ffffff` or `#09090b` text classes (`text-white`, `text-black`) onto polarity-inverting components — doing so turns Dark-mode primary buttons (`#FAFAFA` background) invisible! Always pair `--shd-primary` with `--shd-ink-on-primary`.
5. **NEVER** render a DataTable without an `overflow-x-auto` wrapper or drop `min-w-0` on flex/grid containers — long registry identifiers or CLI strings will blow past `390px` mobile viewports.
6. **NEVER** stack heavy drop shadows (`shadow-xl` / `shadow-2xl`) on resting cards or tables; reserve layered elevation strictly for modal overlays (`--shd-shadow-dialog` and `--shd-shadow-sheet`).
7. **NEVER** drop `.shd-tabular` on numeric table columns or pagination counters, never allow CJK prose to fall back to Songti serif fonts, and never embed official shadcn/ui trademarks or wordmarks inside clean-room demo surfaces.
