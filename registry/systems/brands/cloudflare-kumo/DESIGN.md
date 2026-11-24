# DESIGN.md — Cloudflare Kumo Edge Developer System (Clean-Room Specification)

> Unofficial 100% clean-room architectural study inspired by **Cloudflare Kumo (`github.com/cloudflare/kumo` & `kumo-ui.com`, MIT)** and **Cloudflare Developers (`developers.cloudflare.com`)**. Captures Cloudflare's modern edge-network and Workers developer platform language: strict three-tier semantic surfaces (warm-stone `#FAF9F7` / `#FFFFFF` / `#F2EFE9` in Light seamlessly inverting to obsidian `#0C0B0A` / `#151412` / `#1E1C19` in Dark), WCAG 2.1 AA calibrated Cloudflare signal-orange interactive accents (`#C2410C` Light / `#F6821F` Dark with `#140902` ink), crisp `1px` architectural grid hairlines, `Space Grotesk` editorial grotesque display headings paired with `Inter` UI copy and `JetBrains Mono` telemetry, and keyboard-first Base UI accessibility ergonomics. All demonstrations use the fictional clean-room platform **EdgeLoom Network (织云边缘网络)** with zero Cloudflare trademarks.

---

## 1. Philosophy & Visual Thesis: Semantic Precision for Global Edge Infrastructure

Developer control planes that orchestrate global Anycast routing, edge compute isolates, zero-egress R2 object storage, DNS zones, and web application firewalls operate under tight latency—both in network execution and human comprehension. Cloudflare Kumo rejects ad-hoc primitive color classes and noisy consumer gradients in favor of four disciplined engineering tenets:

1. **Strict Semantic Surface Abstraction (`Base → Surface → Elevated / Recessed`)**: Every interface element resolves its depth through semantic surface tokens: `--kmo-bg` (warm-stone `#FAF9F7` canvas in Light, deep obsidian `#0C0B0A` in Dark), `--kmo-surface` (primary cards, dashboard rails, and data tables), `--kmo-elevated` (floating trace inspectors, toasts, confirmation panels), and `--kmo-recessed` (inset table headers, segmented filter trays, and skeleton placeholders). Switching polarity transforms the entire platform cleanly without conditional mode hacks.
2. **WCAG 2.1 AA Calibrated Cloudflare Signal Orange (`#F6821F`)**: Warm signal orange is the unmistakable pulse of edge telemetry—marking proxied orange-cloud DNS records, active Workers isolates, and live routing arcs. Because raw `#F6821F` (`--kmo-signal`) yields only `2.74:1` contrast with white text, this specification calibrates both polarities mathematically:
   - **In Light (`:root`)**, `--kmo-signal` (`#F6821F`) powers crisp non-text edge beams, active PoP dots, underline tab bars, and orange-cloud icons, while solid buttons step to burnt terracotta-orange `--kmo-primary` (`#C2410C` with `#FFFFFF` = **`5.18:1`** AA) and inline text/tabs use `--kmo-primary-ink` (`#B53C0A`, **`5.81:1`** on white, **`5.33:1`** on `#FFF3EB`).
   - **In Dark (`.dark`)**, obsidian surfaces let signature `#F6821F` shine directly as `--kmo-primary`, paired with deep obsidian-charcoal `--kmo-on-primary` (`#140902`, **`7.60:1`** AAA), while inline links lift to luminous amber-orange `--kmo-primary-ink` (`#FF9B47`, **`8.79:1`** on `#151412`).
3. **Crisp `1px` Architectural Grid Hairlines & Product-Domain Coding**: Modern edge platforms communicate reliability through razor-sharp `1px` structural geometry (`.kmo-grid-backdrop` coordinate grids, `--kmo-hairline` seams, `--kmo-line` control outlines) and clean product-domain accents: Workers Compute in Signal Orange, R2 Storage in Network Blue (`--kmo-info-ink`), D1/KV Health in Emerald (`--kmo-success-ink`), and Workers AI in Violet (`--kmo-ai-ink`).
4. **Monospace Telemetry & Keyboard-First Base UI Ergonomics**: Every switch, segmented tab, filter chip, and CIDR input carries a visible dual-ring `.kmo-focus` halo, explicit `aria-invalid` / `role="alert"` validation semantics, and strict `tabular-nums` alignment across IATA edge PoP codes (`NRT`, `FRA`, `SJC`, `IAD`, `SIN`), isolate CPU timings, and WAF verdicts.

---

## 2. Color & Surface Hierarchy (`tokens.css` Canonical Map)

Every color, surface layer, hairline border, and semantic telemetry token declared in `tokens.css` is authored clean-room and verified to exceed WCAG 2.1 AA (`>= 4.5:1`) in both `:root` (Light) and `.dark` (Dark).

| Semantic Role                   | Token (`tokens.css`)                                             | Light (`:root`)                   | Dark (`.dark`)                    | Edge Developer Platform Usage                                                        |
| :------------------------------ | :--------------------------------------------------------------- | :-------------------------------- | :-------------------------------- | :----------------------------------------------------------------------------------- |
| **Base Application Canvas**     | `--kmo-bg`                                                       | `#faf9f7`                         | `#0c0b0a`                         | Root warm-stone / obsidian console floor with crisp structural framing               |
| **Primary Card Surface**        | `--kmo-surface`                                                  | `#ffffff`                         | `#151412`                         | Workers panels, left dashboard rail, DNS record tables, token forms, top nav bar     |
| **Elevated Overlay Surface**    | `--kmo-elevated`                                                 | `#ffffff`                         | `#1e1c19`                         | Slide-over trace inspectors, deploy toasts, elevated confirmation cards              |
| **Recessed Inset Well**         | `--kmo-recessed`                                                 | `#f2efe9`                         | `#11100e`                         | Table `<thead>` rows, segmented trays, meter tracks, skeleton loading bars           |
| **Interactive Hover Surface**   | `--kmo-hover`                                                    | `#eae6de`                         | `#26231f`                         | Ghost/secondary button hover fills, dismiss buttons, table row hover                 |
| **Monospace Code & Trace Well** | `--kmo-code`                                                     | `#f5f2ec`                         | `#100f0d`                         | Worker TypeScript sandboxes, Edge Tail JSON payloads, waterfall containers           |
| **Cloudflare Signal Orange**    | `--kmo-signal`                                                   | `#f6821f`                         | `#f6821f`                         | Top signal beams, Anycast routing arcs, proxied cloud glyphs, active tab underlines  |
| **Primary Action Fill**         | `--kmo-primary`                                                  | `#c2410c`                         | `#f6821f`                         | Solid primary deploy/issue CTA buttons, active proxy switches                        |
| **Primary Hover / Active**      | `--kmo-primary-hover` / `--kmo-primary-active`                   | `#9a3412` / `#7c2d12`             | `#ff9a3e` / `#de6d10`             | Pointer hover and active press states on solid primary buttons                       |
| **Ink on Primary Fill**         | `--kmo-on-primary`                                               | `#ffffff`                         | `#140902`                         | Guaranteed AA+ foreground ink on `--kmo-primary` across Light & Dark                 |
| **Inline Brand Action Ink**     | `--kmo-primary-ink`                                              | `#b53c0a`                         | `#ff9b47`                         | Inline links, active nav rail items, proxied route badges, signal-orange text labels |
| **Soft Brand Surface & Border** | `--kmo-primary-soft` / `--kmo-primary-border`                    | `#fff3eb` / `#fdba74`             | `#2d1a0a` / `#6e3a10`             | Active navigation highlights, selected trace rows, orange-cloud proxy pills          |
| **Primary Content Ink**         | `--kmo-ink`                                                      | `#161412`                         | `#f5f3ef`                         | Headlines, route patterns, DNS hostnames, active form values                         |
| **Secondary Body Ink**          | `--kmo-ink-secondary`                                            | `#45403a`                         | `#c9c3b8`                         | Supporting console explanations, secondary button text, rule descriptions            |
| **Muted Metadata Ink**          | `--kmo-ink-muted`                                                | `#5e5850`                         | `#a39c91`                         | Table column labels, timestamps, IATA PoP labels, input helper hints                 |
| **Disabled Chrome Ink**         | `--kmo-ink-disabled`                                             | `#948d83`                         | `#686259`                         | Strictly reserved for non-interactive disabled controls and inactive glyphs          |
| **1px Structural Hairline**     | `--kmo-hairline`                                                 | `#e5e0d8`                         | `#282521`                         | Card borders, architectural coordinate grid lines, table row rules, divider seams    |
| **Interactive Control Line**    | `--kmo-line` / `--kmo-line-strong`                               | `#d4cdc3` / `#b8afa3`             | `#3a352f` / `#524b42`             | Input/button outlines (`line`) and pointer hover border depth (`line-strong`)        |
| **Focus Border & Dual Ring**    | `--kmo-border-focus` / `--kmo-shadow-focus`                      | `#c2410c` / `2px+4px`             | `#ff9b47` / `2px+4px`             | High-contrast double-halo keyboard focus ring across all Base UI controls            |
| **R2 / DNS Info Telemetry**     | `--kmo-info-soft` / `--kmo-info-ink` / `--kmo-info-border`       | `#edf7fd` / `#0e5a8a` / `#a8d8f5` | `#102536` / `#6ec4ff` / `#235275` | R2 zero-egress storage, DNS-only records, TLS 1.3 handshake badges                   |
| **Edge Healthy Success**        | `--kmo-success` / `--kmo-success-soft` / `--kmo-success-ink`     | `#157a4e` / `#ecfaf3` / `#0f6640` | `#34c27f` / `#10291d` / `#5ee0a0` | `200 OK` HTTP verdicts, operational PoPs, active DNSSEC (`--kmo-success-border`)     |
| **Rate-Limit Warning**          | `--kmo-warning` / `--kmo-warning-soft` / `--kmo-warning-ink`     | `#b45309` / `#fef7e8` / `#8a3e05` | `#f59e0b` / `#2b200c` / `#fbbf4a` | Managed challenges, rate-limit alerts (`--kmo-warning-border`)                       |
| **WAF Block & Destructive**     | `--kmo-danger` / `--kmo-danger-hover` / `--kmo-on-danger`        | `#c2272d` / `#a11d22` / `#ffffff` | `#c92a30` / `#d63137` / `#ffffff` | Revoke API token buttons, critical WAF block actions                                 |
| **Danger Soft Telemetry Pair**  | `--kmo-danger-soft` / `--kmo-danger-ink` / `--kmo-danger-border` | `#fef0f1` / `#b02026` / `#f7b3b7` | `#331416` / `#ff8c91` / `#6e2529` | Blocked requests (`403 WAF`), invalid CIDR alerts, origin errors                     |
| **Workers AI / Vectorize Tier** | `--kmo-ai-soft` / `--kmo-ai-ink` / `--kmo-ai-border`             | `#f5f3ff` / `#6d28d9` / `#ddd6fe` | `#221836` / `#c4b5fd` / `#4c3575` | Edge GPU inference, AI Gateway caching, Vectorize index badges                       |

---

## 3. Typography & CJK Discipline

Global edge engineering teams move continuously between editorial developer documentation, dense Chinese/English console tables, and strict ASCII network telemetry (`api.edgeloom.dev/*`, `203.0.113.0/24`, `8f2a9c1b-NRT`).

- **Editorial Grotesque Display (`--kmo-font-display`)**: `"Space Grotesk", "Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif` — delivers Kumo's crisp architectural grotesque character on hero headlines and dashboard section titles (`-0.02em` to `-0.03em` tight display tracking).
- **Edge Console UI Sans (`--kmo-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif` — balances English operational chrome and Simplified Chinese policy copy cleanly at dense sizes.
- **Technical Telemetry Monospace (`--kmo-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — always combined with `.kmo-tabular` (`font-variant-numeric: tabular-nums`) on millisecond cold starts (`0.84 ms`), throughput readouts (`2.48M req/s`), HTTP status codes, and CIDR subnets.

| Typographic Role            | Font Stack           | Size / Weight           | Line-Height | Edge Platform Role                                                           |
| :-------------------------- | :------------------- | :---------------------- | :---------- | :--------------------------------------------------------------------------- |
| **Hero Display Headline**   | `--kmo-font-display` | `30px–44px` / `700`     | `1.08`      | Developer platform hero statements (`-0.03em` tracking)                      |
| **Section & Console Title** | `--kmo-font-display` | `16px–24px` / `700`     | `1.2`       | Dashboard section headers, Anycast mesh title, capability headings           |
| **Panel & Card Header**     | `--kmo-font-sans`    | `14px` / `600`          | `1.4`       | Console cards, rule editor headers, API token section titles                 |
| **Console Body & Forms**    | `--kmo-font-sans`    | `13px–14px` / `400–500` | `1.55`      | Policy descriptions, form inputs, Zero-Trust toggles (`1.68` CJK body prose) |
| **Routes, Colos & Traces**  | `--kmo-font-mono`    | `11px–13px` / `500–600` | `1.45`      | Worker globs, DNS records, IATA PoP codes, JSON headers (`.kmo-tabular`)     |

---

## 4. Layout Rhythm, Geometry & 390px Safety

1. **Disciplined Technical Radius Ladder**:
   - `--kmo-radius-xs` (`4px`): Micro badges, HTTP status pills, IATA PoP tags, copy buttons, skeleton bars.
   - `--kmo-radius-sm` (`6px`): Primary buttons, text/CIDR inputs, segmented trays, alert banners.
   - `--kmo-radius-md` (`8px`): Standard console cards (`<KmoPanel>`), Workers code sandboxes, toast overlays.
   - `--kmo-radius-lg` (`12px`): Modal shells and featured architecture containers.
   - `--kmo-radius-pill` (`9999px`): Toggle switches (`<KmoSwitch>`) and live Edge Tail heartbeat dots.
2. **Elevation & Hairline Grid Discipline**:
   - Default panels rely on `1px solid` `--kmo-hairline` plus subtle `--kmo-shadow-low`.
   - Reserve `--kmo-shadow-elevated` strictly for live sandboxes, elevated inspectors, and deploy toasts.
3. **390px Narrow-Viewport Safety**:
   - Every scene root enforces `overflow-x-hidden` and every flex/grid child declares `min-w-0`.
   - Multi-column Workers, DNS, R2, and WAF tables wrap inside `overflow-x-auto` with explicit minimum widths (`min-w-[640px]`).
   - The left-rail dashboard collapses cleanly into a horizontal wrapping nav bar on mobile viewports.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- `EdgeLoomMark`: Clean-room geometric edge-relay prism SVG emblem powered by `--kmo-primary`, `--kmo-signal`, and `--kmo-on-primary`.
- `KmoButton`: Five developer-console variants (`primary`, `secondary`, `outline`, `ghost`, `danger`) × `sm | md | lg`, `loading` (`<KmoSpinner>`), `disabled`, and `.kmo-focus`.
- `KmoBadge`: Monospace-ready semantic status badges (`brand`, `info`, `success`, `warning`, `danger`, `ai`, `neutral`) with optional live pulse dot.
- `KmoPanel`: Hairline-framed semantic container (`surface` | `elevated` | `recessed`) with header bar and metadata slot.
- `KmoInput`, `KmoSwitch`, `KmoBanner`: Keyboard-first controls with `.kmo-focus` dual halos and `.kmo-input-error` (`aria-invalid="true"` + `role="alert"`).
- `KmoSegmented`, `KmoTabs`, `KmoCodeBlock`, `KmoMeter`, `KmoKeyValue`, `KmoToast`, `KmoSpinner`, `KmoSkeleton`: Full developer platform and dashboard primitives.

### Edge-Grade Motion Choreography

| Token / Animation                  | Timing & Easing                                          | Role                                                                                          |
| :--------------------------------- | :------------------------------------------------------- | :-------------------------------------------------------------------------------------------- |
| `--kmo-dur-fast`                   | `100ms` `--kmo-ease-edge` (`cubic-bezier(0.2, 0, 0, 1)`) | Button fills, 1px hairline hover states, proxy switch thumb slide                             |
| `--kmo-dur-panel` + `kmo-panel-in` | `160ms` `--kmo-ease-edge`                                | Trace payload panel reveals, deploy toasts, inline rule drawers                               |
| `kmo-pulse`                        | `1800ms` ease-in-out infinite                            | Single live Edge Tail status dot indicating active log streaming                              |
| `kmo-spin` / `kmo-shimmer`         | `680ms` linear / `1350ms` ease                           | Async Worker deploy spinner (`<KmoSpinner>`) and recessed loading skeletons (`<KmoSkeleton>`) |

All motion collapses to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair across warm-stone Light (`:root`) and obsidian Dark (`.dark`) clears WCAG 2.1 AA (`>= 4.5:1`):

- **Warm-Stone Neutral Text & Surfaces (Light `:root`)**:
  - `--kmo-ink` (`#161412`) on `--kmo-surface` (`#FFFFFF`) = **`18.37:1`** (AAA), on `--kmo-bg` (`#FAF9F7`) = **`17.46:1`** (AAA), on `--kmo-recessed` (`#F2EFE9`) = **`16.01:1`** (AAA).
  - `--kmo-ink-secondary` (`#45403A`) on `#FAF9F7` = **`9.75:1`** (AAA); `--kmo-ink-muted` (`#5E5850`) on `#FAF9F7` = **`6.68:1`** (AA+), on `#F2EFE9` = **`6.12:1`** (AA+).
- **Obsidian Neutral Text & Surfaces (Dark `.dark`)**:
  - `--kmo-ink` (`#F5F3EF`) on `--kmo-bg` (`#0C0B0A`) = **`17.74:1`** (AAA), on `--kmo-surface` (`#151412`) = **`16.61:1`** (AAA), on `--kmo-elevated` (`#1E1C19`) = **`15.34:1`** (AAA).
  - `--kmo-ink-muted` (`#A39C91`) on `#0C0B0A` = **`7.23:1`** (AAA), on `#151412` = **`6.77:1`** (AA+).
- **Cloudflare Signal Orange Dual-Polarity Calibration**:
  - **Light**: `--kmo-on-primary` (`#FFFFFF`) on `--kmo-primary` (`#C2410C`) = **`5.18:1`** (AA), inline `--kmo-primary-ink` (`#B53C0A`) on `#FFFFFF` = **`5.81:1`**, on `--kmo-primary-soft` (`#FFF3EB`) = **`5.33:1`**.
  - **Dark**: `--kmo-on-primary` (`#140902`) on signature `--kmo-primary` (`#F6821F`) = **`7.60:1`** (AAA), inline `--kmo-primary-ink` (`#FF9B47`) on `#151412` = **`8.79:1`**.
- **Product-Domain & Semantic Badges**:
  - **Info (R2 / DNS)**: Light `#0E5A8A` on `#EDF7FD` = **`6.78:1`**; Dark `#6EC4FF` on `#102536` = **`8.21:1`**.
  - **Success (Healthy Edge)**: Light `#0F6640` on `#ECFAF3` = **`6.52:1`**; Dark `#5EE0A0` on `#10291D` = **`9.32:1`**.
  - **Warning (Challenge)**: Light `#8A3E05` on `#FEF7E8` = **`7.10:1`**; Dark `#FBBF4A` on `#2B200C` = **`9.62:1`**.
  - **Danger (WAF Block)**: Light `#B02026` on `#FEF0F1` = **`6.15:1`** (Solid `#FFFFFF` on `#C2272D` = **`5.80:1`**); Dark `#FF8C91` on `#331416` = **`7.52:1`** (Solid `#FFFFFF` on `#C92A30` = **`5.44:1`**).
  - **AI (Workers AI)**: Light `#6D28D9` on `#F5F3FF` = **`6.64:1`**; Dark `#C4B5FD` on `#221836` = **`9.05:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER render white text (`#FFFFFF`) over raw `#F6821F` (`--kmo-signal`)**: `#FFFFFF` on `#F6821F` measures `2.74:1` and fails WCAG 2.1 AA. Always pair Light solid CTAs with `--kmo-primary` (`#C2410C` + `#FFFFFF`) and Dark solid CTAs with `--kmo-primary` (`#F6821F` + `--kmo-on-primary` `#140902`).
2. **NEVER bypass semantic surface tokens with hardcoded cold blue-gray Tailwind defaults**: Kumo's identity depends on warm-stone (`#FAF9F7` / `#F2EFE9`) and warm-obsidian (`#0C0B0A` / `#151412` / `#1E1C19`) polarity surfaces.
3. **NEVER drown `1px` edge hairlines in consumer glassmorphism, thick blurs, or glowing neon orange halos**: Technical authority comes from crisp `1px` `--kmo-hairline` and `--kmo-line` geometry.
4. **NEVER print QA contrast metrics or design-system self-commentary inside product screens**: Keep dashboards, landing pages, and settings 100% authentic to edge-infrastructure engineering.
5. **NEVER omit `overflow-x-auto` around DNS, Workers, R2, or WAF tables**: Long route globs and JSON traces must scroll smoothly without widening narrow viewports.
6. **NEVER embed Cloudflare cloud logos or trademarks**: Keep all product visuals anchored to clean-room `<EdgeLoomMark>` or the host application's identity.
7. **NEVER allow live latency readouts or request counters to jitter horizontally**: Enforce `--kmo-font-mono` and `.kmo-tabular` on every numeric telemetry column.
