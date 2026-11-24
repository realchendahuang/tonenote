# DESIGN.md — HeroUI Luminous Fluid System (Clean-Room Specification)

> Unofficial 100% clean-room open-source study inspired by **HeroUI (`github.com/heroui-inc/heroui` & `heroui.com`, MIT)**. HeroUI Pro commercial templates are strictly excluded; every token, layout, and interactive workflow in this pack is authored from first principles to capture the signature Tailwind CSS + React Aria fluid SaaS aesthetic: luminous pure obsidian (`#000000`) and stepped Zinc surfaces (`#18181B` / `#27272A` / `#3F3F46` / `#52525B`) mirrored by crisp white light surfaces, translucent frosted-glass chips, smooth springy pill tabs, and calibrated `#006FEE` cobalt, orchid, and emerald semantic glow tokens. All product workflows use the fictional clean-room developer platform **LuminaEdge Cloud (流光边缘云)** with zero HeroUI trademarks.

---

## 1. Philosophy & Visual Thesis: Luminous Zinc Depth Meets Spring-Tactile SaaS Precision

Modern developer tools and AI infrastructure consoles live in an unusual aesthetic sweet spot: they demand the keyboard accessibility and density of React Aria engineering primitives while feeling as fluid, tactile, and visually electric as flagship consumer software. HeroUI resolves this tension through four disciplined visual pillars:

1. **Pure Obsidian & Stepped Zinc Polarity**: Rather than washing dark mode in muddy blue-gray mist, HeroUI anchors Dark mode on true `#000000` obsidian (`--hru-bg-canvas`) and steps interactive containers cleanly upward along the neutral Zinc scale (`--hru-content-1` `#18181B`, `--hru-content-2` `#27272A`, `--hru-content-3` `#3F3F46`, `--hru-content-4` `#52525B`). Light mode mirrors that discipline with pure `#FFFFFF` cards floating cleanly over `#F4F4F5` Zinc-100 canvas beds. Because neutrals carry zero accidental tint, semantic glows read immediately as intentional signals rather than background noise.
2. **Translucent Frosted-Glass Accents Without Legibility Loss**: Signature status badges, sticky developer navbars, and telemetry pills use `.hru-glass` and `.hru-glass-chip` (`backdrop-filter: blur(12px)` paired with calibrated `--hru-glass-bg` and hairline `--hru-glass-border`). Glass is treated as an atmospheric accent layer—never as a low-contrast container for dense data tables or form validation inputs.
3. **Vibrant Semantic Glow Hierarchy**: HeroUI's iconic cobalt (`#006FEE`) anchors primary actions and active focus rings, complemented by orchid secondary accents (`#7828C8` Light / `#AE7EDE` Dark), emerald health states (`#0D7441` Light / `#17C964` Dark), warm amber advisories, and rose-crimson destructive triggers. Elevated `shadow` buttons project a soft chromatic halo (`--hru-shadow-primary`, `--hru-shadow-orchid`, `--hru-shadow-emerald`) that communicates affordance without bulky gradients or neon clutter.
4. **Fluid `12px–14px` Geometry & Springy Pill Mechanics**: Cards settle onto generous `14px` corners (`--hru-radius-lg`), buttons and inputs hold `12px` or `8px` fluid curves (`--hru-radius-md`, `--hru-radius-sm`), and navigation tabs snap into `9999px` pill tracks (`--hru-radius-pill`) animated by a subtle spring curve (`--hru-ease-spring`) and `scale(0.97)` tactile press feedback (`.hru-press`). Every interactive control follows React Aria accessibility ergonomics with explicit double-ring `:focus-visible` states (`--hru-shadow-focus`).

---

## 2. Color & Surface Hierarchy (`tokens.css` Canonical Map)

Every surface tier, frosted-glass layer, neutral Zinc ink, and semantic color role in `tokens.css` is explicitly paired across Light (`:root`) and Dark (`.dark`) with mathematically verified WCAG 2.1 AA+ contrast ratios. No hardcoded palette literals appear in scene components; all visual polarity switches atomically through `.dark`.

| Semantic Role                | Token (`tokens.css`)                                                                                                                                                   | Light (`:root`)                                                       | Dark (`.dark`)                                                        | Platform & Component Usage                                   |
| :--------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------- | :-------------------------------------------------------------------- | :----------------------------------------------------------- |
| **Root Base**                | `--hru-bg`                                                                                                                                                             | `#ffffff`                                                             | `#000000`                                                             | Document root backdrop and pure dark obsidian bed            |
| **Workspace Canvas**         | `--hru-bg-canvas`                                                                                                                                                      | `#f4f4f5`                                                             | `#000000`                                                             | Outer application canvas framing elevated cards              |
| **Primary Card Surface**     | `--hru-bg-surface`                                                                                                                                                     | `#ffffff`                                                             | `#18181b`                                                             | Cards, tables, auth panels, active pill thumb                |
| **Elevated Container**       | `--hru-bg-elevated`                                                                                                                                                    | `#ffffff`                                                             | `#27272a`                                                             | Popovers, nested inspector panels, active menus              |
| **Zinc Content Step 1**      | `--hru-content-1`                                                                                                                                                      | `#ffffff`                                                             | `#18181b`                                                             | Default card surface matching HeroUI content1 tier           |
| **Zinc Content Step 2**      | `--hru-content-2`                                                                                                                                                      | `#f4f4f5`                                                             | `#27272a`                                                             | Pill tab tracks, input wells, secondary button fills         |
| **Zinc Content Step 3**      | `--hru-content-3`                                                                                                                                                      | `#e4e4e7`                                                             | `#3f3f46`                                                             | Hovered neutral fills, skeleton tracks, dividers             |
| **Zinc Content Step 4**      | `--hru-content-4`                                                                                                                                                      | `#d4d4d8`                                                             | `#52525b`                                                             | Pressed neutral controls and strong interactive pills        |
| **Frosted Header Glass**     | `--hru-glass-bg`                                                                                                                                                       | `rgba(255, 255, 255, 0.78)`                                           | `rgba(24, 24, 27, 0.72)`                                              | Sticky frosted top navigation bar with 12px blur             |
| **Frosted Blur Chip**        | `--hru-glass-chip`                                                                                                                                                     | `rgba(255, 255, 255, 0.72)`                                           | `rgba(39, 39, 42, 0.68)`                                              | Translucent status chips, hero region tags, latency pills    |
| **Glass Hairline Edge**      | `--hru-glass-border`                                                                                                                                                   | `rgba(24, 24, 27, 0.1)`                                               | `rgba(255, 255, 255, 0.12)`                                           | Crisp specular perimeter on frosted glass containers         |
| **Primary Cobalt Fill**      | `--hru-primary`                                                                                                                                                        | `#006fee`                                                             | `#006fee`                                                             | Primary solid & shadow CTA buttons, checked switches         |
| **Primary Hover / Active**   | `--hru-primary-hover` / `--hru-primary-active`                                                                                                                         | `#005bc4` / `#004493`                                                 | `#005bc4` / `#004493`                                                 | Deepened cobalt states on pointer hover & press              |
| **Ink on Primary**           | `--hru-ink-on-primary`                                                                                                                                                 | `#ffffff`                                                             | `#ffffff`                                                             | AA-verified foreground label over `--hru-primary` (`4.66:1`) |
| **Primary Inline Ink**       | `--hru-primary-ink`                                                                                                                                                    | `#005bc4`                                                             | `#5ea2ff`                                                             | Text links, bordered primary buttons, active icons           |
| **Primary Soft Tint & Ink**  | `--hru-primary-soft` / `--hru-primary-ink-soft`                                                                                                                        | `#e6f1fe` / `#0050ad`                                                 | `#0e223d` / `#80b8ff`                                                 | Flat primary chips, selected table rows, info banners        |
| **Primary Border**           | `--hru-primary-border`                                                                                                                                                 | `#99c7fb`                                                             | `#1d4b8c`                                                             | Bordered primary buttons and tinted callout frames           |
| **Orchid Secondary Fill**    | `--hru-orchid` / `--hru-ink-on-orchid`                                                                                                                                 | `#7828c8` / `#ffffff`                                                 | `#ae7ede` / `#190829`                                                 | AI gateway actions, experimental feature shadow CTAs         |
| **Orchid Hover**             | `--hru-orchid-hover`                                                                                                                                                   | `#6020a0`                                                             | `#c197eb`                                                             | Hover feedback for orchid secondary actions                  |
| **Orchid Soft & Ink**        | `--hru-orchid-soft` / `--hru-orchid-ink` / `--hru-orchid-border`                                                                                                       | `#f2eafa` / `#6020a0` / `#c9a9e9`                                     | `#241338` / `#c996f9` / `#5a2b8c`                                     | Model chips, AI routing badges, beta capability tags         |
| **Primary Content Ink**      | `--hru-ink`                                                                                                                                                            | `#18181b`                                                             | `#fafafa`                                                             | Headlines, KPI numerals, table primary cells, labels         |
| **Secondary Ink**            | `--hru-ink-secondary`                                                                                                                                                  | `#3f3f46`                                                             | `#d4d4d8`                                                             | Body copy, inspector descriptions, inactive pill text        |
| **Muted Metadata Ink**       | `--hru-ink-muted`                                                                                                                                                      | `#52525b`                                                             | `#a1a1aa`                                                             | Table column headers, helper text, latency captions          |
| **Disabled Ink**             | `--hru-ink-disabled`                                                                                                                                                   | `#71717a`                                                             | `#71717a`                                                             | Strictly reserved for non-interactive disabled controls      |
| **Structural Borders**       | `--hru-border` / `--hru-border-strong` / `--hru-border-focus`                                                                                                          | `#e4e4e7` / `#d4d4d8` / `#006fee`                                     | `#27272a` / `#3f3f46` / `#5ea2ff`                                     | Hairline card frames, input outlines, focus perimeter        |
| **Emerald Success Suite**    | `--hru-emerald` / `--hru-ink-on-emerald` / `--hru-emerald-soft` / `--hru-emerald-ink` / `--hru-emerald-border`                                                         | `#0d7441` / `#ffffff` / `#e8faf0` / `#0d7441` / `#74dfa2`             | `#17c964` / `#042211` / `#0c291a` / `#45d483` / `#176139`             | Live deployments, healthy edge regions, positive badges      |
| **Warning Advisory Suite**   | `--hru-warning` / `--hru-warning-soft` / `--hru-warning-ink` / `--hru-warning-border`                                                                                  | `#f5a524` / `#fefce8` / `#945200` / `#fbdba7`                         | `#f5a524` / `#2e1f08` / `#f7b750` / `#70490f`                         | Rate-limit alerts, canary soak notices, quota warnings       |
| **Danger Destructive Suite** | `--hru-danger` / `--hru-danger-hover` / `--hru-ink-on-danger` / `--hru-danger-soft` / `--hru-danger-ink` / `--hru-danger-border`                                       | `#c20e4d` / `#920b3a` / `#ffffff` / `#fee7ef` / `#c20e4d` / `#faa0bf` | `#c20e4d` / `#920b3a` / `#ffffff` / `#350f1e` / `#ff70a2` / `#7a1b3d` | Rollback buttons, validation alerts, revoked tokens          |
| **Glow & Focus Shadows**     | `--hru-shadow-card` / `--hru-shadow-elevated` / `--hru-shadow-primary` / `--hru-shadow-orchid` / `--hru-shadow-emerald` / `--hru-shadow-focus` / `--hru-shadow-danger` | Soft zinc drop + chromatic halos                                      | Inset hairline + deep obsidian glows                                  | Surface lift, signature HeroUI shadow buttons, focus rings   |

---

## 3. Typography & CJK Discipline

Developer workspaces running bilingual Chinese and English copy demand crisp baseline alignment between Latin geometric glyphs and Simplified Chinese ideographs, paired with unambiguous monospace telemetry for IDs, token counts, and edge latencies.

- **Modern Geometric Sans (`--hru-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Inter supplies clean tall x-height geometry and razor-sharp `500`/`600`/`700` weights; PingFang SC and Noto Sans SC guarantee identical optical density for Simplified Chinese without ever falling back to serif Songti.
- **Developer Telemetry Monospace (`--hru-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Always combined with `.hru-tabular` (`font-variant-numeric: tabular-nums`) on deployment hashes (`dep_8f2a9c`), millisecond latencies (`18.4 ms`), token throughput counters, and HTTP status codes so live updates never cause horizontal jitter.

| Typographic Role              | Font Token        | Size / Weight           | Line Height / Tracking | Applied Context                                             |
| :---------------------------- | :---------------- | :---------------------- | :--------------------- | :---------------------------------------------------------- |
| **Hero Display Title**        | `--hru-font-sans` | `28px–36px` / `700`     | `1.14` / `-0.03em`     | Developer portal hero statement (`max-w-2xl`)               |
| **Section & Console Heading** | `--hru-font-sans` | `18px–22px` / `700`     | `1.28` / `-0.02em`     | Control plane titles, AI studio headers, auth panels        |
| **Card & Inspector Title**    | `--hru-font-sans` | `15px–16px` / `600`     | `1.4` / `-0.01em`      | Capability cards, detail drawer titles, preference groups   |
| **Body & Bilingual Prose**    | `--hru-font-sans` | `14px` / `400–500`      | `1.6` (CJK `1.68`)     | Prompt responses, descriptions, settings explanations       |
| **Compact Controls & Chips**  | `--hru-font-sans` | `12px–13px` / `500–600` | `1.4`                  | Pill tabs, frosted chips, button labels, form captions      |
| **Telemetry & JSON Code**     | `--hru-font-mono` | `11.5px–13px` / `500`   | `1.5` (`.hru-tabular`) | Edge regions (`hkg1`), trace IDs, latency metrics, payloads |

**CJK Punctuation & Line-Length Guardrails**: Keep CJK descriptions between 28 and 42 characters per column line (`max-w-2xl` in hero blocks), insert clean spacing around inline Latin acronyms (`Edge 边缘节点`, `P99 延迟`), and never compress Chinese body copy below `1.55` line height.

---

## 4. Layout Rhythm, Geometry & 390px Responsive Safety

HeroUI layouts combine airy SaaS spacing with structured developer control grids so dense telemetry remains calm and scannable across desktop monitors and narrow `390px` mobile viewports.

1. **Layered Canvas & Sticky Frosted Header**:
   - Top navigation bars render at `56px–60px` height using `.hru-glass` (`backdrop-filter: blur(12px)`) with a `1px` `--hru-glass-border` bottom rule, allowing scrolling obsidian or zinc content to refract gently underneath.
   - Main workspaces center inside `max-w-6xl` containers with `px-4 py-6 sm:px-6` outer breathing room and `gap-4` / `gap-5` modular card spacing.
2. **Signature Fluid Radius Ladder**:
   - `--hru-radius-sm` (`8px`): Compact icon buttons, small badges, table row checkboxes, code snippets.
   - `--hru-radius-md` (`12px`): Standard buttons (`HeroButton`), form inputs (`HeroInput`), alert banners, inspector wells.
   - `--hru-radius-lg` (`14px`): Primary cards (`HeroCard`), hero feature plates, auth shells, trace inspection drawers.
   - `--hru-radius-pill` (`9999px`): Springy pill tab tracks (`HeroTabs`), translucent status chips (`HeroChip`), toggle switches (`HeroSwitch`), status indicator dots.
3. **390px / 540px Zero-Overflow Discipline**:
   - Every top-level scene wrapper sets `min-h-full w-full overflow-x-hidden`.
   - Every flex and grid child containing long hashes, bilingual headings, or JSON traces sets `min-w-0` so text truncates or wraps cleanly instead of pushing containers past `390px`.
   - Pill tab rails and filter chip clusters use `flex-wrap` on narrow viewports so controls stack gracefully rather than clipping off-screen.
   - Every multi-column deployment or telemetry table wraps in a dedicated `overflow-x-auto` scroll container with `min-w-[640px]` table width so column alignment never collapses into unreadable vertical lettering.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`LuminaPrismMark`**: Clean-room faceted prism squircle emblem built purely from `--hru-primary`, `--hru-orchid`, and `--hru-ink-on-primary` (zero HeroUI logos).
- **`HeroButton`**: Six canonical HeroUI variants (`solid`, `shadow`, `bordered`, `flat`, `light`, `ghost`) paired with semantic colors (`primary`, `secondary`, `success`, `danger`, `default`), `sm | md | lg` heights, `loading` (`<HeroSpinner>` + `aria-busy`), `disabled`, `.hru-press`, and `.hru-focus`.
- **`HeroChip`**: Signature translucent frosted chips (`variant="glass"` using `.hru-glass-chip`), plus `flat`, `dot`, and `bordered` variants across `default | primary | secondary | success | warning | danger` tones.
- **`HeroTabs`**: Rounded `9999px` pill tab rail on `--hru-content-2` where the active tab elevates onto `--hru-bg-surface` with crisp shadow lift and spring transition timing (`--hru-dur-spring` + `--hru-ease-spring`).
- **`HeroCard`, `HeroInput`, `HeroSwitch`, `HeroAlert`, `HeroSpinner`, `HeroSkeleton`**: Full 7-state coverage (default, hover, active, focus-visible, disabled, loading, error) including `.hru-input-error`, `aria-invalid`, and `role="alert"`.

### Component State Matrix

| Component                              | Default State                                                                                       | Hover State                                                                  | Active & Focus-Visible                                                                       | Disabled / Loading / Error                                                                        |
| :------------------------------------- | :-------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------ |
| **`HeroButton` (`shadow` / `solid`)**  | `--hru-primary` bg, `--hru-ink-on-primary` text, `12px` radius (`--hru-shadow-primary` on `shadow`) | Shifts to `--hru-primary-hover` (`140ms`, `.hru-ctrl`) with subtle glow lift | `.hru-press` scales to `0.97`; `.hru-focus` draws double ring `--hru-shadow-focus`           | `disabled`: `opacity-50 cursor-not-allowed`; `loading`: `<HeroSpinner>` + `aria-busy="true"`      |
| **`HeroButton` (`flat` / `bordered`)** | `--hru-primary-soft` bg or transparent + `--hru-primary-border`, `--hru-primary-ink-soft` text      | Subtle border/opacity reinforcement without polarity flip                    | `.hru-press` `scale(0.97)` + `--hru-shadow-focus` ring                                       | Maintains `>= 5.8:1` text readability across both themes                                          |
| **`HeroChip` (`glass` / `flat`)**      | `.hru-glass-chip` blur or semantic `*-soft` tint with `9999px` pill radius                          | Interactive chips brighten border to `--hru-primary-border`                  | Active filter chips promote to `--hru-primary-soft` + `--hru-primary-ink-soft`               | Optional dismiss/reset action remains keyboard-focusable                                          |
| **`HeroTabs` (Pill Rail)**             | `--hru-content-2` pill container, inactive buttons in `--hru-ink-secondary`                         | Inactive label brightens to `--hru-ink`                                      | Active pill elevates to `--hru-bg-surface` with `--hru-shadow-card` and `--hru-shadow-focus` | `role="tablist"` / `role="tab"` / `aria-selected` semantics preserved                             |
| **`HeroInput`**                        | `--hru-content-2` recessed well, `1px` `--hru-border-strong`, `12px` radius                         | Border subtly strengthens toward `--hru-ink-muted`                           | Border locks to `--hru-border-focus` + `--hru-shadow-focus`                                  | `.hru-input-error` applies `--hru-danger` border + `--hru-shadow-danger` + `role="alert"` message |
| **`HeroSwitch`**                       | `--hru-content-3` pill track (off) / `--hru-primary` (on), circular white thumb                     | Thumb halo subtly expands on hover                                           | Spring travel (`--hru-dur-spring` `--hru-ease-spring`) + `--hru-shadow-focus`                | `disabled`: reduced opacity, non-interactive cursor                                               |

### Motion Choreography

| Token / Keyframe                    | Timing & Curve                                                    | Role & Usage                                                        |
| :---------------------------------- | :---------------------------------------------------------------- | :------------------------------------------------------------------ |
| `--hru-dur-fast`                    | `140ms` `--hru-ease-out` (`cubic-bezier(0.16, 1, 0.3, 1)`)        | Button hover color shift, chip border highlight, press compression  |
| `--hru-dur-spring`                  | `220ms` `--hru-ease-spring` (`cubic-bezier(0.34, 1.45, 0.64, 1)`) | Pill tab elevation, toggle switch thumb glide, tactile micro-bounce |
| `--hru-dur-sheet` + `hru-spring-in` | `280ms` `--hru-ease-spring`                                       | Inspector drawer entrance, AI trace cards, validation alert arrival |
| `hru-fade-up`                       | `220ms` `--hru-ease-out`                                          | Staggered metric cards and prompt stream message reveals            |
| `hru-pulse-glow`                    | `2200ms` `ease-in-out` infinite                                   | Subtle live edge node heartbeat dot on status chips                 |
| `hru-spin` / `hru-shimmer`          | `680ms` / `1500ms`                                                | Async deployment spinner and skeleton placeholder hydration         |

All transitions, `.hru-press` transforms, and `@keyframes` collapse cleanly to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair in `tokens.css` is mathematically calibrated and verified to exceed WCAG 2.1 AA (`>= 4.5:1` for normal text, `>= 3.0:1` for UI components) across BOTH Light (`:root`) and Dark (`.dark`) themes:

- **Neutral Zinc Ink Ladder**:
  - **Light (`:root`)**: `--hru-ink` (`#18181B`) on `#FFFFFF` = **`17.72:1`** (AAA), on `#F4F4F5` = **`16.12:1`** (AAA); `--hru-ink-secondary` (`#3F3F46`) on `#FFFFFF` = **`10.44:1`** (AAA), on `#F4F4F5` = **`9.50:1`** (AAA); `--hru-ink-muted` (`#52525B`) on `#FFFFFF` = **`7.73:1`** (AAA), on `#F4F4F5` = **`7.03:1`** (AAA), on `#E4E4E7` (`--hru-content-3`) = **`6.09:1`** (AA).
  - **Dark (`.dark`)**: `--hru-ink` (`#FAFAFA`) on `#000000` = **`20.12:1`** (AAA), on `#18181B` = **`16.97:1`** (AAA), on `#27272A` = **`14.27:1`** (AAA); `--hru-ink-secondary` (`#D4D4D8`) on `#27272A` = **`10.08:1`** (AAA); `--hru-ink-muted` (`#A1A1AA`) on `#000000` = **`8.19:1`** (AAA), on `#18181B` = **`6.91:1`** (AA), on `#27272A` = **`5.81:1`** (AA).
- **Cobalt Primary Polarity**:
  - **Light**: `#FFFFFF` (`--hru-ink-on-primary`) on `--hru-primary` (`#006FEE`) = **`4.66:1`** (AA), on `--hru-primary-hover` (`#005BC4`) = **`6.38:1`** (AA); inline `--hru-primary-ink` (`#005BC4`) on `#FFFFFF` = **`6.38:1`**, on `#F4F4F5` = **`5.80:1`**; `--hru-primary-ink-soft` (`#0050AD`) on `--hru-primary-soft` (`#E6F1FE`) = **`6.68:1`**.
  - **Dark**: `#FFFFFF` on `--hru-primary` (`#006FEE`) = **`4.66:1`** (AA); inline `--hru-primary-ink` (`#5EA2FF`) on `#18181B` = **`6.82:1`** (AA), on `#27272A` = **`5.74:1`** (AA); `--hru-primary-ink-soft` (`#80B8FF`) on `--hru-primary-soft` (`#0E223D`) = **`7.77:1`** (AAA).
- **Orchid, Emerald, Warning & Danger Semantic Pairs**:
  - **Orchid**: Light solid `#FFFFFF` on `#7828C8` = **`7.15:1`** (AAA), soft `#6020A0` on `#F2EAFA` = **`8.11:1`** (AAA); Dark solid `#190829` (`--hru-ink-on-orchid`) on `#AE7EDE` = **`6.17:1`** (AA), soft `#C996F9` on `#241338` = **`7.52:1`** (AAA).
  - **Emerald**: Light solid `#FFFFFF` on `#0D7441` = **`5.85:1`** (AA), soft `#0D7441` on `#E8FAF0` = **`5.39:1`** (AA); Dark solid `#042211` (`--hru-ink-on-emerald`) on `#17C964` = **`8.79:1`** (AAA), soft `#45D483` on `#0C291A` = **`8.16:1`** (AAA).
  - **Warning**: Light soft `#945200` on `#FEFCE8` = **`5.86:1`** (AA); Dark soft `#F7B750` on `#2E1F08` = **`9.00:1`** (AAA).
  - **Danger**: Solid `#FFFFFF` on `#C20E4D` = **`6.06:1`** (AA) in both themes; Light soft `#C20E4D` on `#FEE7EF` = **`5.17:1`** (AA); Dark soft `#FF70A2` on `#350F1E` = **`6.53:1`** (AA).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** render raw `#006FEE` text directly over `#18181B` dark cards (`3.80:1`) or `#F4F4F5` light wells (`4.24:1`) — route all inline cobalt text and flat tags through `--hru-primary-ink` and `--hru-primary-ink-soft` (`>= 5.74:1`).
2. **NEVER** pair pure white text with bright Dark-mode `--hru-orchid` (`#AE7EDE`) or `--hru-emerald` (`#17C964`) solid buttons — always consume `--hru-ink-on-orchid` (`#190829`) and `--hru-ink-on-emerald` (`#042211`).
3. **NEVER** bury dense data tables or form validation inputs inside heavy semi-transparent blur panes — reserve `.hru-glass` and `.hru-glass-chip` for sticky navbars, floating hero badges, and compact telemetry chips.
4. **NEVER** replace HeroUI's crisp `#000000` / `#18181B` Zinc dark polarity with muddy purple-black or rainbow neon gradients across every card; let semantic glows (`--hru-shadow-primary`, `--hru-shadow-orchid`) remain surgical accents.
5. **NEVER** omit React Aria keyboard focus rings (`.hru-focus`), `aria-invalid` / `role="alert"` form errors, or `overflow-x-auto` around data tables, which breaks accessibility and `390px` viewports.
6. **NEVER** replicate commercial HeroUI Pro templates or embed HeroUI brand marks — keep all compositions clean-room with `<LuminaPrismMark>` or the host brand emblem.
7. **NEVER** allow Simplified Chinese headlines or developer telemetry to degrade into Songti serifs or non-tabular numbers.
