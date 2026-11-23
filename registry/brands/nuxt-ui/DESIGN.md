# DESIGN.md — Nuxt UI Dark-First SaaS & Docs System (Clean-Room Specification)

> Unofficial clean-room open-source token study normalized from **Nuxt UI v3/v4 (`github.com/nuxt/ui` & `ui.nuxt.com`, MIT)**, its accessible headless foundation **Reka UI (`github.com/unovue/reka-ui`, MIT)**, and the CSS-first **Tailwind CSS v4 (`@theme`, MIT)** token engine. Captures the signature Vue/Nuxt ecosystem dark-first engineering aesthetic: deep cool Midnight Slate surfaces (`#020420` canvas / `#0F172A` surface / `#1E293B` elevated planes), electric Nuxt Emerald (`#00DC82` delivering `11.11:1` AAA over `#020420` in Dark, stepping to `#007A4B` with `#FFFFFF` at `5.40:1` AA in Light), razor-crisp `1px` hairline cards, restrained radial emerald top-glow atmospheres, and accessible `⌘K` command palettes. All scenes portray the clean-room fictional edge platform **VerveKit Cloud (绿光棱镜 · `vervekit.example`)** with zero official Nuxt logos or trademarks.

---

## 1. Philosophy & Visual Thesis: Midnight Slate & Electric Emerald Engineering

Developer documentation portals and cloud SaaS consoles routinely fall into one of two tired visual ruts: flat pure-black shells where cards bleed into the background without spatial hierarchy, or over-decorated neon dashboards whose glowing borders compete directly with code blocks, latency readouts, and navigation menus. Nuxt UI solves both failures through a disciplined synthesis of **cool Midnight Slate luminance layering**, **calibrated Electric Emerald accents**, and **CSS-first Tailwind v4 semantic tokens**.

Four core architectural convictions shape every surface, hairline, and interactive component in this system:

1. **Deep Midnight Slate Rather Than Neutral Charcoal**: While pure-black or neutral-gray dark consoles flatten visual atmosphere, Nuxt UI's signature dark canvas anchors at `#020420` (`--nux-bg-canvas`) — a deep nocturnal indigo-slate whose subtle blue undertone gives emerald highlights crystalline clarity. Primary cards step cleanly onto Tailwind Slate 900 (`--nux-bg-surface` `#0F172A`), recessed code blocks anchor to `#0B1124` (`--nux-bg-code`), subtle tracks settle on `#131C31` (`--nux-bg-subtle`), and floating command palettes and popovers rise cleanly to Slate 800 (`--nux-bg-elevated` `#1E293B`). This deliberate four-tier elevation ladder guarantees effortless figure-ground legibility without needing heavy drop shadows.
2. **Electric Emerald Disciplined by Polarity**: `#00DC82` (`--nux-green-400`) is unmistakably tied to the Vue and Nuxt developer ecosystem. In Dark mode — the system's canonical primary polarity — `#00DC82` serves as both high-emphasis fill (`--nux-primary`) paired with midnight ink (`--nux-ink-on-primary` `#020420` at **`11.11:1` AAA**) and razor-sharp link/outline ink (`--nux-primary-ink`) across `#020420` (`11.11:1`), `#0F172A` (`9.83:1`), and `#1E293B` (`8.05:1`). In Light mode, raw `#00DC82` against white drops to `1.80:1`, so all text-bearing Light primaries step decisively down the same emerald hue to `#007A4B` (`--nux-primary` with `#FFFFFF` at **`5.40:1` AA**), while `#00DC82` remains reserved for decorative status dots, swatch rulers, and subtle atmospheric gradients.
3. **Luminous Radial Top-Glow + Razor Hairlines**: Instead of saturating cards with heavy glass blur or outer neon halos, Nuxt UI frames hero headers and featured spotlight cards with whisper-thin `1px` borders (`--nux-border` `#1E293B` Dark / `#E2E8F0` Light) paired with a wide, low-opacity radial emerald aura anchored along the upper viewport edge (`--nux-glow-hero` and `--nux-glow-card`). The eye reads crisp structure first and atmospheric luminescence second — never letting decoration interfere with reading code or scanning deployment logs.
4. **Six-Variant Semantic Composition Powered by Reka UI**: Every interactive button, badge, and toolbar action derives from one unified semantic variant scale — `solid`, `soft`, `subtle`, `outline`, `ghost`, and `danger` — paired with WAI-ARIA state-machine ergonomics (`role="dialog"`, `role="tablist"`, `role="switch"`, `aria-invalid`, keyboard-driven `⌘K` command palettes, and Escape dismissal). Product teams assemble complex dashboards, documentation sites, and theme editors without inventing one-off hex colors.

### Architectural Distinction Within the Developer-Tool Ecosystem

Understanding how Nuxt UI separates itself visually from adjacent emerald-accented developer interfaces ensures clean design identity:

- **Versus Neutral Charcoal Database Studios**: Database consoles typically rely on warm-neutral `#121212` / `#171717` / `#1F1F1F` layers and muted `#3ECF8E` forest greens suited to dense SQL grid editors. Nuxt UI operates in a noticeably cooler midnight-blue slate gamut (`#020420` → `#0F172A` → `#1E293B`) paired with brighter, purer electric `#00DC82` emerald and wide radial hero luminescence tailored to documentation portals, component showcases, and modern full-stack SaaS.
- **Versus Light-First Enterprise Admin Suites**: Light-first Vue admin libraries emphasize pure `#FFFFFF` workbenches with `#18A058` medium greens and flat `3px` rectangular chrome. Nuxt UI defaults to Dark mode (`#020420`), employs friendlier `6px`–`12px` Tailwind v4 geometry, elevates command-palette navigation (`⌘K`) as a first-class workflow, and exposes `soft` and `subtle` translucent emerald washes for modern SaaS polish.

---

## 2. Color & Surface Hierarchy (`tokens.css` Canonical Map)

Every surface step, radial top-glow, Emerald 50–950 ramp token, Slate neutral ink, semantic alert color, radius step, shadow, and motion variable declared in `tokens.css` is cataloged below. Light (`:root`) and Dark (`.dark`) mappings are strictly symmetric so toggling theme polarity requires zero component overrides.

| Semantic Role                      | Token (`tokens.css`)                                                                    | Light (`:root`)                               | Dark (`.dark` Default)                            | SaaS Console & Documentation Usage                                                                                                                                    |
| :--------------------------------- | :-------------------------------------------------------------------------------------- | :-------------------------------------------- | :------------------------------------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Root Base Backdrop**             | `--nux-bg`                                                                              | `#ffffff`                                     | `#020420`                                         | Document root background and full-bleed sticky shell headers                                                                                                          |
| **Application Canvas**             | `--nux-bg-canvas`                                                                       | `#f8fafc`                                     | `#020420`                                         | Outer Slate `50` / Midnight `#020420` workspace canvas framing cards                                                                                                  |
| **Primary Card Surface**           | `--nux-bg-surface`                                                                      | `#ffffff`                                     | `#0f172a`                                         | Hairline feature cards, dashboard tables, doc panels, auth containers                                                                                                 |
| **Elevated Plane / Palette**       | `--nux-bg-elevated`                                                                     | `#ffffff`                                     | `#1e293b`                                         | `⌘K` command palette dialog, dropdown menus, floating inspectors                                                                                                      |
| **Subtle Recessed Well**           | `--nux-bg-subtle`                                                                       | `#f1f5f9`                                     | `#131c31`                                         | Tab tracks, keyboard `<kbd>` chips, metric recessed trays, skeletons                                                                                                  |
| **Interactive Hover Well**         | `--nux-bg-hover`                                                                        | `#e2e8f0`                                     | `#233046`                                         | Hovered table rows, neutral command palette rows, ghost hover wash                                                                                                    |
| **Code & CLI Block Surface**       | `--nux-bg-code`                                                                         | `#f1f5f9`                                     | `#0b1124`                                         | Deep midnight code containers for `@theme`, `nuxi`, and `app.config`                                                                                                  |
| **Overlay Scrim Backdrop**         | `--nux-scrim`                                                                           | `rgba(2, 4, 32, 0.42)`                        | `rgba(2, 4, 32, 0.76)`                            | Translucent midnight backdrop dimming workspace behind `⌘K` modal                                                                                                     |
| **Hero Top-Glow Aura**             | `--nux-glow-hero`                                                                       | Radial emerald `14%` top wash                 | Radial emerald `20%` midnight glow                | Luminous top-edge atmospheric backdrop on landing and doc headers                                                                                                     |
| **Spotlight Card Glow**            | `--nux-glow-card`                                                                       | Radial emerald `8%` top wash                  | Radial emerald `13%` top wash                     | Subtle top-edge illumination inside featured `spotlight` page cards                                                                                                   |
| **Emerald Light Ramp (50–200)**    | `--nux-green-50` / `--nux-green-100` / `--nux-green-200`                                | `#ecfdf5` / `#d1fae5` / `#a7f3d0`             | `#ecfdf5` / `#d1fae5` / `#a7f3d0`                 | Light-mode `soft` / `subtle` fills, hover washes, and swatch stops                                                                                                    |
| **Emerald Vivid Ramp (300–500)**   | `--nux-green-300` / `--nux-green-400` / `--nux-green-500`                               | `#6ee7b7` / `#00dc82` / `#00c16a`             | `#6ee7b7` / `#00dc82` / `#00c16a`                 | Signature Electric Nuxt Emerald (`#00DC82`), dark CTA fill & accents                                                                                                  |
| **Emerald Mid-Deep (600–800)**     | `--nux-green-600` / `--nux-green-700` / `--nux-green-800`                               | `#00a155` / `#007a4b` / `#00633d`             | `#00a155` / `#007a4b` / `#00633d`                 | Light-mode focus border, AA primary fill (`#007A4B`), hover & soft ink                                                                                                |
| **Emerald Deep Anchors (900–950)** | `--nux-green-900` / `--nux-green-950`                                                   | `#004e30` / `#052e23`                         | `#004e30` / `#052e23`                             | Light-mode pressed fill (`#004E30`) and Dark-mode emerald soft well                                                                                                   |
| **Brand Graphic Accent**           | `--nux-brand-accent`                                                                    | `#00c16a`                                     | `#00dc82`                                         | Non-text brand prism accents, live deployment pulse dots, progress bars                                                                                               |
| **Primary Solid Fill**             | `--nux-primary`                                                                         | `#007a4b`                                     | `#00dc82`                                         | `solid` buttons, checked switches, active primary pills (`5.40 / 11.11`)                                                                                              |
| **Primary Hover / Active**         | `--nux-primary-hover` / `--nux-primary-active`                                          | `#00633d` / `#004e30`                         | `#34e89e` / `#00c16a`                             | Verified interactive hover/press states (`>= 7.36:1` L / `>= 8.49:1` D)                                                                                               |
| **Ink on Primary Fill**            | `--nux-ink-on-primary`                                                                  | `#ffffff`                                     | `#020420`                                         | Crisp foreground label ink on `--nux-primary` (`5.40:1` L / `11.11:1` D)                                                                                              |
| **Primary Inline & Soft Ink**      | `--nux-primary-ink` / `--nux-primary-ink-soft`                                          | `#007a4b` / `#00633d`                         | `#00dc82` / `#4ade9a`                             | `outline` / `ghost` text, active nav links, `soft` & `subtle` labels                                                                                                  |
| **Primary Soft & Hover Wash**      | `--nux-primary-soft` / `--nux-primary-soft-hover`                                       | `#ecfdf5` / `#d1fae5`                         | `#052e23` / `#083d2f`                             | `soft` / `subtle` surfaces, active command rows, hovered outline wash                                                                                                 |
| **Primary Semantic Borders**       | `--nux-primary-border` / `--nux-primary-border-strong`                                  | `#6ee7b7` / `#007a4b`                         | `#0f5940` / `#00dc82`                             | `subtle` hairline frame (`1px`) and crisp `outline` button boundary                                                                                                   |
| **Primary Content Ink**            | `--nux-ink`                                                                             | `#0f172a`                                     | `#f8fafc`                                         | Headings, card titles, command item names, form values, metric figures                                                                                                |
| **Secondary Body Ink**             | `--nux-ink-secondary`                                                                   | `#334155`                                     | `#cbd5e1`                                         | Documentation prose, feature explanations, command descriptions                                                                                                       |
| **Muted Metadata Ink**             | `--nux-ink-muted`                                                                       | `#475569`                                     | `#94a3b8`                                         | Table column headers, deployment timestamps, CLI labels, shortcut hints                                                                                               |
| **Disabled Control Ink**           | `--nux-ink-disabled`                                                                    | `#94a3b8`                                     | `#475569`                                         | Strictly reserved for inactive disabled controls and placeholder chrome                                                                                               |
| **Hairline Borders & Focus**       | `--nux-border` / `--nux-border-strong` / `--nux-border-focus`                           | `#e2e8f0` / `#cbd5e1` / `#00a155`             | `#1e293b` / `#334155` / `#00dc82`                 | `1px` card hairlines, input borders, dividers, and focus outline edge                                                                                                 |
| **Success Semantic Set**           | `--nux-success` / `--nux-success-soft` / `--nux-success-ink` / `--nux-success-border`   | `#16a34a` / `#f0fdf4` / `#15803d` / `#86efac` | `#22c55e` / `#052e16` / `#4ade80` / `#166534`     | Healthy edge deployments, passing builds, active production badges                                                                                                    |
| **Warning Semantic Set**           | `--nux-warning` / `--nux-warning-soft` / `--nux-warning-ink` / `--nux-warning-border`   | `#d97706` / `#fffbeb` / `#92400e` / `#fcd34d` | `#f59e0b` / `#2e1f05` / `#fbbf24` / `#854d0e`     | Cold-start advisories, degraded preview regions, deprecation callouts                                                                                                 |
| **Danger Semantic Set**            | `--nux-danger` / `--nux-danger-hover` / `--nux-danger-soft` / `--nux-danger-ink`        | `#b91c1c` / `#991b1b` / `#fef2f2` / `#b91c1c` | `#b91c1c` / `#dc2626` / `#351015` / `#fca5a5`     | Token revocation CTA (`--nux-ink-on-danger`), form error border (`--nux-danger-border`)                                                                               |
| **Info & Indigo Accents**          | `--nux-info-soft` / `--nux-info-ink` / `--nux-indigo-soft` / `--nux-indigo-ink`         | `#f0f9ff` / `#0369a1` / `#eef2ff` / `#4338ca` | `#08273e` / `#7dd3fc` / `#1c1f4a` / `#a5b4fc`     | Docs callouts (`--nux-info`, `--nux-info-border`) and Nitro/Edge tags (`--nux-indigo`, `--nux-indigo-border`)                                                         |
| **Typography Stacks**              | `--nux-font-sans` / `--nux-font-mono`                                                   | `Public Sans` + CJK / `JetBrains Mono`        | `Public Sans` + CJK / `JetBrains Mono`            | Unified geometric sans for UI/docs and tabular monospace for CLI/tokens                                                                                               |
| **Radii Ladder**                   | `--nux-radius-xs` / `--nux-radius-sm` / `--nux-radius-md` / `--nux-radius-lg`           | `4px` / `6px` / `8px` / `12px`                | `4px` / `6px` / `8px` / `12px`                    | Keycaps (`4px`), controls (`6px`), callouts (`8px`), cards (`12px`), pills (`--nux-radius-pill`)                                                                      |
| **Shadows & Motion Tokens**        | `--nux-shadow-xs` .. `--nux-shadow-palette` / `--nux-dur-fast` .. `--nux-ease-standard` | Crisp slate shadows / `120ms`–`220ms`         | Deep midnight glow / `cubic-bezier(0.16,1,0.3,1)` | Card elevation (`--nux-shadow-sm`, `--nux-shadow-md`), focus ring (`--nux-shadow-focus`, `--nux-shadow-danger`), panel duration (`--nux-dur-base`, `--nux-dur-panel`) |

---

## 3. Typography & CJK Discipline

Nuxt UI pairs `Public Sans` — the exact open-counter neo-grotesque typeface championed on `ui.nuxt.com` — with `JetBrains Mono` for CLI snippets, Tailwind `@theme` CSS tokens, and tabular edge telemetry. Simplified Chinese copy sits cleanly on modern sans-serif fallbacks with balanced vertical rhythm and zero serif clash.

- **Primary Documentation & UI Sans (`--nux-font-sans`)**: `"Public Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Public Sans provides slightly broader letter proportions and generous apertures compared with narrow neo-grotesques, making dark-mode headings on `#020420` feel open, poised, and effortless to scan alongside Chinese glyphs.
- **Technical & Telemetry Monospace (`--nux-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Always paired with `.nux-tabular` (`font-variant-numeric: tabular-nums`) on millisecond latency counters (`14 ms`), contrast figures (`11.11:1`), deployment SHA hashes, and keyboard shortcut badges (`⌘K`, `Esc`).

| Typographic Role              | Font Stack        | Size / Weight       | Line Height | Tracking   | SaaS Console & Documentation Usage                                      |
| :---------------------------- | :---------------- | :------------------ | :---------- | :--------- | :---------------------------------------------------------------------- |
| **Aurora Hero Headline**      | `--nux-font-sans` | `26px–36px` / `700` | `1.18`      | `-0.03em`  | Primary landing display heading resting beneath `--nux-glow-hero`       |
| **Section & Doc Heading**     | `--nux-font-sans` | `18px–22px` / `700` | `1.3`       | `-0.02em`  | Dashboard view titles, MDX documentation headings, modal headers        |
| **Card & Panel Title**        | `--nux-font-sans` | `15px–16px` / `600` | `1.38`      | `-0.015em` | Hairline `UPageCard` titles, table group titles, auth card headings     |
| **Body & Documentation Copy** | `--nux-font-sans` | `14px` / `400–500`  | `1.62–1.68` | `0`        | Feature descriptions, guide paragraphs, alert guidance, input values    |
| **Control & Table Text**      | `--nux-font-sans` | `12px–13px` / `500` | `1.45`      | `0`        | Button labels, tab triggers, deployment rows, filter chips              |
| **CLI, Tokens & Keycaps**     | `--nux-font-mono` | `11px–13px` / `500` | `1.45`      | `0.01em`   | `pnpm add`, `app.config.ts`, CSS variables, `<kbd>` caps, commit hashes |

### Bilingual CJK Pairing Rules

1. **Generous CJK Line-Height on Dark Planes**: Light text over `#020420` and `#0F172A` exhibits slight optical halation if packed tightly. Keep multi-line Simplified Chinese prose at `leading-relaxed` (`1.62–1.68`) and `font-normal` (`400`) or `font-medium` (`500`), never ultra-thin `300`.
2. **Clean Latin–CJK Spacing & Zero Chinese Italics**: Insert clean spaces around technical terms (`Tailwind v4 语义令牌`, `Reka UI 命令面板`, `11.11:1 AAA 对比度`), and never italicize Chinese headlines or callout captions.
3. **Intact Control Labels**: Button and tab labels stay concise (`2–6` Chinese characters or `1–3` English words) with `whitespace-nowrap` so `solid / soft / subtle / outline` toolbars wrap cleanly on narrow screens without clipping words mid-character.
4. **Monospace Telemetry Separation**: Keep package scopes (`@vervekit/ui`), region codes (`sin1`, `hnd1`, `fra1`), and contrast figures strictly in `--nux-font-mono` with `.nux-tabular` so numerical columns stay vertically aligned during live filtering.

---

## 4. Layout Rhythm, Hairline Geometry & 390px Safety

Nuxt UI achieves its calm, technical precision through predictable `4px` base spacing increments, ultra-clean `1px` slate hairlines, and resilient responsive grids that collapse gracefully down to `390px` mobile viewports.

### Spatial Architecture & Grid Cadence

1. **Sticky Glass-Free Hairline Top Bar**: Top navigation bars render on `--nux-bg-surface` (or `--nux-bg-canvas`) separated by a crisp `1px` bottom hairline (`--nux-border`). Left anchors the geometric `<VervePrismMark>` + workspace title; right exposes a compact `⌘K` search button and primary action without cluttering the header.
2. **Aurora Hero Framing**: Landing and documentation headers apply `.nux-aurora-hero` (`--nux-glow-hero`) directly to the full-width top section above a `max-w-6xl` container (`px-4 sm:px-6 py-8 sm:py-10`). The radial emerald wash illuminates the top `220px`–`280px` behind the display headline and gently dissolves into `--nux-bg-canvas` before dense tables or forms begin.
3. **Hairline Surface & Radius Ladder**:
   - `--nux-radius-xs` (`4px`): Keyboard shortcut badges (`⌘K`, `Esc`), inline swatch chips, micro code tags.
   - `--nux-radius-sm` (`6px`): Canonical default for `NuxtButton`, `NuxtInput`, `NuxtBadge`, and segmented tab buttons — crisp enough for developer tooling yet warmer than harsh `2px` corners.
   - `--nux-radius-md` (`8px`): Callout alerts, CLI install boxes, nested inspector wells, and search result rows.
   - `--nux-radius-lg` (`12px`): Primary hairline `NuxtCard` panels, `⌘K` command palette modal frame, and auth sheets.
   - `--nux-radius-pill` (`9999px`): Reserved exclusively for `<NuxtSwitch>` tracks, live status indicator dots, and compact version pills.
4. **Command Palette Modal Ergonomics**: `<NuxtCommandPalette>` centers near the upper third of the viewport (`max-w-xl w-full`) on `--nux-bg-elevated` (`#1E293B` Dark / `#FFFFFF` Light) with `1px` `--nux-border-strong` and `--nux-shadow-palette` over `--nux-scrim`. Users filter commands live, click or jump directly to routes/tokens, and dismiss via `Escape` or backdrop click.

### 390px & 540px Responsive Safety Contract

1. **Zero Horizontal Page Overflow**: Every root scene container sets `min-h-full w-full overflow-x-hidden`.
2. **Flex & Grid `min-w-0` Discipline**: Every multi-column panel (`lg:grid-cols-12`, `md:grid-cols-2`), code block container, and sidebar flex child carries `min-w-0` so long CLI strings, commit hashes, or CSS variable names scroll cleanly inside their code well rather than widening the viewport.
3. **Mandatory `overflow-x-auto` Table Wrappers**: Every edge deployment inventory table, API key audit table, and token matrix sits inside an explicit `overflow-x-auto` wrapper with crisp column padding and `whitespace-nowrap` on tabular numeric cells.
4. **Wrapping Toolbars & Controls**: Button variant bars, filter strips, and segmented package-manager tabs always use `flex-wrap` with generous `gap-2` so touch targets remain comfortable at `390px` width without overlapping.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`VervePrismMark`**: Clean-room geometric emerald prism mark built strictly on `--nux-primary` and `--nux-ink-on-primary` (zero official Nuxt mountain logo trademarks).
- **`NuxtButton`**: Six semantic variants — `solid`, `soft`, `subtle`, `outline`, `ghost`, and `danger` — across `xs`, `sm`, `md`, and `lg` sizes with `loading` (`<NuxtSpinner>`), `disabled`, tactile `.nux-ctrl` press feedback (`scale(0.985)`), and dual-offset `.nux-focus` emerald focus rings.
- **`NuxtBadge`**: Supports `solid`, `soft`, `subtle`, and `outline` appearances across `emerald`, `neutral`, `success`, `warning`, `danger`, `info`, and `indigo` semantic tones.
- **`NuxtCard`**: Four container treatments — `surface` (`--nux-bg-surface` + `1px` `--nux-border`), `spotlight` (adds `.nux-spotlight-card` emerald top wash + subtle emerald border), `subtle` (`--nux-bg-subtle`), and `outline` (transparent framed card).
- **`NuxtCommandPalette`**: Interactive Reka-style accessible command dialog with live fuzzy filtering, categorized command sections, `<NuxtKbd>` keycap badges, `Escape` dismissal, and empty-query recovery.
- **`NuxtInput`, `NuxtSwitch`, `NuxtTabs`, `NuxtAlert`, `NuxtKbd`, `NuxtSkeleton`**: Complete validated form, disclosure, and loading primitives wired with `aria-invalid`, `role="alert"`, `role="switch"`, and `role="tablist"`.

### Six-Variant Interactive State Matrix

| Component                    | Default                                                                             | Hover                                                           | Active / Focus-Visible                                          | Disabled / Loading / Error                                                                |
| :--------------------------- | :---------------------------------------------------------------------------------- | :-------------------------------------------------------------- | :-------------------------------------------------------------- | :---------------------------------------------------------------------------------------- |
| **`NuxtButton` (`solid`)**   | `--nux-primary` bg, `--nux-ink-on-primary` ink, `6px` (`--nux-radius-sm`)           | Transitions to `--nux-primary-hover` (`120ms`, `.nux-ctrl`)     | `scale(0.985)` + `--nux-primary-active`; `.nux-focus` dual ring | `disabled`: `opacity-50`, `cursor-not-allowed`; `loading`: `aria-busy` + `<NuxtSpinner>`  |
| **`NuxtButton` (`soft`)**    | `--nux-primary-soft` bg, transparent border, `--nux-primary-ink-soft` label         | Deepens smoothly to `--nux-primary-soft-hover` (`120ms`)        | `scale(0.985)` press + `--nux-shadow-focus`                     | Retains `>= 6.49:1` Light and `>= 7.10:1` Dark across rest and hover                      |
| **`NuxtButton` (`subtle`)**  | `--nux-primary-soft` bg, `1px` `--nux-primary-border`, `--nux-primary-ink-soft` ink | Deepens fill to `--nux-primary-soft-hover` + crisp emerald edge | `scale(0.985)` press + `--nux-shadow-focus`                     | Signature Nuxt UI hybrid pill for `⌘K` triggers and highlighted actions                   |
| **`NuxtButton` (`outline`)** | Transparent bg, `1px` `--nux-primary-border-strong`, `--nux-primary-ink` label      | Washes interior gently with `--nux-primary-soft`                | `scale(0.985)` press + `--nux-shadow-focus`                     | Razor-crisp boundary across both `#020420` midnight and `#FFFFFF` light planes            |
| **`NuxtButton` (`ghost`)**   | Transparent bg, `--nux-ink-secondary` ink, borderless                               | Soft neutral `--nux-bg-hover` wash with `--nux-ink` text        | `scale(0.985)` press + `--nux-shadow-focus`                     | Ideal for compact toolbar triggers, copy buttons, and dismiss controls                    |
| **`NuxtInput`**              | `--nux-bg-surface`, `1px` `--nux-border-strong`, `--nux-radius-sm`                  | Border sharpens smoothly toward `--nux-border-focus`            | `--nux-border-focus` + `--nux-shadow-focus`                     | `.nux-input-error` applies `--nux-danger` border + `--nux-shadow-danger` + `role="alert"` |
| **`NuxtCommandPalette`**     | Closed; trigger displays `⌘K` badge and `aria-expanded="false"`                     | Trigger shifts hairline border to `--nux-border-strong`         | Reveals with `nux-palette-in` (`220ms`) over `--nux-scrim`      | Live fuzzy query with instant empty-state reset and `Escape` / scrim close                |

### Motion Choreography

| Token / Keyframe                     | Timing & Curve                                                  | Functional Purpose                                                               |
| :----------------------------------- | :-------------------------------------------------------------- | :------------------------------------------------------------------------------- |
| `--nux-dur-fast` + `.nux-ctrl`       | `120ms` `--nux-ease-standard` (`cubic-bezier(0.16, 1, 0.3, 1)`) | Hairline hover color shift, `scale(0.985)` button depression, switch thumb glide |
| `--nux-dur-base` + `nux-fade-in`     | `180ms` `--nux-ease-standard`                                   | Tab panel switches, deployment detail reveal, theme preview transitions          |
| `--nux-dur-panel` + `nux-palette-in` | `220ms` `--nux-ease-standard`                                   | `⌘K` command palette `-8px` scale-up entrance over `--nux-scrim`                 |
| `nux-spin` / `nux-shimmer`           | `650ms` linear / `1400ms` ease                                  | Async deploy button spinner and table/card skeleton loading placeholders         |

Every transition, active transform, and keyframe animation collapses immediately to `0.01ms` inside `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Calibration

Every foreground/background pair across Dark (`.dark`, default) and Light (`:root`) — including button hover/active shifts, `soft` and `subtle` emerald washes, muted table headers on recessed wells, and destructive status alerts — is mathematically verified to exceed WCAG 2.1 AA (`>= 4.5:1`), with primary Dark emerald anchors exceeding AAA (`>= 7.0:1`).

### Exact Verified Dark Polarity Ratios (`.dark` — Primary Experience)

- **Electric Nuxt Emerald Primaries**:
  - `--nux-ink-on-primary` (`#020420`) on `--nux-primary` (`#00DC82`) = **`11.11:1` AAA**
  - `--nux-ink-on-primary` (`#020420`) on `--nux-primary-hover` (`#34E89E`) = **`12.67:1` AAA**
  - `--nux-ink-on-primary` (`#020420`) on `--nux-primary-active` (`#00C16A`) = **`8.49:1` AAA**
  - `--nux-primary-ink` (`#00DC82`) on `--nux-bg-canvas` (`#020420`) = **`11.11:1` AAA**, on `--nux-bg-surface` (`#0F172A`) = **`9.83:1` AAA**, on `--nux-bg-elevated` (`#1E293B`) = **`8.05:1` AAA**
  - `--nux-primary-ink-soft` (`#4ADE9A`) on `--nux-primary-soft` (`#052E23`) = **`8.59:1` AAA**, on `--nux-primary-soft-hover` (`#083D2F`) = **`7.10:1` AAA**
- **Midnight Slate Neutral Ladder**:
  - `--nux-ink` (`#F8FAFC`) on `#020420` = **`19.28:1` AAA**, on `#0F172A` = **`17.06:1` AAA**, on `#1E293B` = **`13.98:1` AAA**, on `#233046` = **`12.68:1` AAA**
  - `--nux-ink-secondary` (`#CBD5E1`) on `#1E293B` = **`9.85:1` AAA**
  - `--nux-ink-muted` (`#94A3B8`) on `#020420` = **`7.87:1` AAA**, on `#0F172A` = **`6.96:1` AA+**, on `#1E293B` = **`5.71:1` AA**, on `#233046` = **`5.17:1` AA**
- **Dark Semantic Status Pairs**:
  - Success (`#4ADE80` on `#052E16` = **`8.55:1` AAA**), Warning (`#FBBF24` on `#2E1F05` = **`9.57:1` AAA**), Danger Soft (`#FCA5A5` on `#351015` = **`8.95:1` AAA**), Danger Solid (`#FFFFFF` on `#B91C1C` = **`6.47:1` AA+**, hover `#DC2626` = **`4.83:1` AA**), Info (`#7DD3FC` on `#08273E` = **`9.19:1` AAA**), Indigo (`#A5B4FC` on `#1C1F4A` = **`7.84:1` AAA**).

### Exact Verified Light Polarity Ratios (`:root` — Crisp Slate Daylight)

- **Why Light Emerald Steps to `#007A4B`**: Raw `#00DC82` against `#FFFFFF` yields only `1.80:1`, making white text unreadable. Stepping down the identical emerald scale to `--nux-primary` (`#007A4B`) delivers **`5.40:1` AA** with `#FFFFFF`, deepening to **`7.36:1` AAA** on hover (`#00633D`) and **`9.85:1` AAA** on press (`#004E30`).
- **Light Soft / Subtle & Inline Links**:
  - `--nux-primary-ink` (`#007A4B`) on `#FFFFFF` = **`5.40:1` AA**, on `#F8FAFC` = **`5.17:1` AA**, on `#F1F5F9` = **`4.93:1` AA**
  - `--nux-primary-ink-soft` (`#00633D`) on `--nux-primary-soft` (`#ECFDF5`) = **`6.99:1` AA+**, on `--nux-primary-soft-hover` (`#D1FAE5`) = **`6.49:1` AA+**
- **Slate Light Neutral Ladder**:
  - `--nux-ink` (`#0F172A`) on `#FFFFFF` = **`17.85:1` AAA**, on `#F8FAFC` = **`17.06:1` AAA**, on `#F1F5F9` = **`16.30:1` AAA**, on `#E2E8F0` = **`14.48:1` AAA**
  - `--nux-ink-secondary` (`#334155`) on `#F8FAFC` = **`9.90:1` AAA**, on `#F1F5F9` = **`9.45:1` AAA**
  - `--nux-ink-muted` (`#475569`) on `#FFFFFF` = **`7.58:1` AAA**, on `#F8FAFC` = **`7.24:1` AAA**, on `#F1F5F9` = **`6.92:1` AA+**, on `#E2E8F0` = **`6.15:1` AA**
- **Light Semantic Status Pairs**:
  - Success (`#15803D` on `#F0FDF4` = **`4.79:1` AA**), Warning (`#92400E` on `#FFFBEB` = **`6.84:1` AA+**), Danger Soft (`#B91C1C` on `#FEF2F2` = **`5.91:1` AA**), Danger Solid (`#FFFFFF` on `#B91C1C` = **`6.47:1` AA+**, hover `#991B1B` = **`8.31:1` AAA**), Info (`#0369A1` on `#F0F9FF` = **`5.57:1` AA**), Indigo (`#4338CA` on `#EEF2FF` = **`7.07:1` AAA**).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** place `#FFFFFF` text on `#00DC82` (`1.80:1` failure) or `#00C16A` (`2.37:1` failure) — always pair `--nux-primary` with `--nux-ink-on-primary` (`#020420` in Dark for `11.11:1` AAA; `#FFFFFF` on `#007A4B` in Light for `5.40:1` AA).
2. **NEVER** replace Midnight Slate (`#020420` → `#0F172A` → `#1E293B`) with generic flat `#000000` or muddy `#121212` dark panels, which destroy Nuxt UI's cool nocturnal slate depth and cause it to blur into unrelated database consoles.
3. **NEVER** bathe entire pages, form inputs, or data tables in heavy neon green outer box-shadows (`box-shadow: 0 0 32px #00dc82`) — restrict luminescence strictly to subtle radial top-glows (`--nux-glow-hero`, `--nux-glow-card`) and crisp `1px` hairlines.
4. **NEVER** flatten every action into identical bright green `solid` buttons — enforce the six-variant semantic ladder (`solid`, `soft`, `subtle`, `outline`, `ghost`, `danger`) so only one primary commitment leads each toolbar or card.
5. **NEVER** strip focus indicators with bare `outline-none` without applying `.nux-focus` (`--nux-shadow-focus`), and never omit `aria-invalid`, `role="alert"`, or `Escape` dismissal on command palettes and auth forms.
6. **NEVER** apply `--nux-ink-disabled` to readable labels, timestamps, or table headings, and never hardcode literal polarity-breaking hex values inside interactive scenes or omit `overflow-x-auto` on tables (`390px` viewport safety).
7. **NEVER** embed official Nuxt mountain logos or trademarked brand names inside demo UI — keep all examples clean-room under fictional **VerveKit Cloud (`vervekit.example`)** and `<VervePrismMark>`, and keep Simplified Chinese copy strictly on crisp modern sans fallbacks (`PingFang SC` / `Noto Sans SC`).
