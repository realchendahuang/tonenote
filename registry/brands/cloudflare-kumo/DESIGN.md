# DESIGN.md — Cloudflare Kumo Edge Developer System (Clean-Room Specification)

> Unofficial 100% clean-room architectural study inspired by **Cloudflare Kumo (`github.com/cloudflare/kumo` & `kumo-ui.com`, MIT)**. Captures Cloudflare's modern edge-network and Workers developer console language: strict three-tier semantic surfaces (warm-stone `#FAF9F7` / `#FFFFFF` / `#F2EFE9` in Light seamlessly inverting to obsidian `#0C0B0A` / `#151412` / `#1E1C19` in Dark), WCAG 2.1 AA calibrated signal-orange interactive accents (`#C2410C` Light / `#F38020` Dark with `#140902` ink), crisp `1px` edge grid hairlines, keyboard-first Base UI accessibility ergonomics, and tabular monospace DNS, Workers, and WAF telemetry. All interactive demonstrations use the fictional clean-room platform **EdgeLoom Network (织云边缘网络)** with zero Cloudflare cloud logos or trademarks.

---

## 1. Philosophy & Visual Thesis: Semantic Precision for Global Edge Infrastructure

Developer control planes that manage global Anycast routing, edge compute isolates, DNS zones, and web application firewalls operate under tight latency—both in network execution and human comprehension. Cloudflare Kumo rejects ad-hoc primitive color classes and cluttered dark-mode overrides in favor of four disciplined engineering tenets:

1. **Strict Semantic Surface Abstraction (`Base → Surface → Elevated / Recessed`)**: Rather than scattering hardcoded gray scale numbers across templates, every interface element resolves its depth through semantic surface tokens: `--kmo-bg` (warm-stone `#FAF9F7` canvas in Light, deep obsidian `#0C0B0A` in Dark), `--kmo-surface` (primary cards and data tables), `--kmo-elevated` (popovers, slide-over rule inspectors, trace modals), and `--kmo-recessed` (inset table headers, filter trays, and skeleton placeholders). Switching polarity transforms the entire workspace cleanly without a single component-level color branch.
2. **WCAG 2.1 AA Calibrated Signal-Orange Dual Polarity**: Warm orange is the unmistakable pulse of edge-network telemetry—signifying proxied DNS records, active Workers isolates, and live routing edges. However, raw signal orange `#F38020` (`--kmo-signal`) only yields `2.67:1` contrast with white labels, which fails readability for primary buttons and inline links in bright daylight environments. This specification solves that cleanly:
   - **In Light (`:root`)**, `--kmo-signal` (`#F38020`) drives crisp non-text edge rails, active PoP dots, and proxied indicator badges, while solid buttons step to burnt terracotta-orange `--kmo-primary` (`#C2410C` with `#FFFFFF` = **`5.18:1`** AA) and inline text/tabs use `--kmo-primary-ink` (`#B53C0A`, **`5.81:1`** on white, **`5.33:1`** on `#FFF3EB`).
   - **In Dark (`.dark`)**, obsidian surfaces let signature `#F38020` shine directly as `--kmo-primary`, paired with deep obsidian-charcoal `--kmo-on-primary` (`#140902`, **`7.40:1`** AA+), while inline links lift to luminous amber-orange `--kmo-primary-ink` (`#FF9B47`, **`8.79:1`** on `#151412`).
3. **Crisp `1px` Edge Grid Hairlines Over Heavy Shadows**: Modern developer platforms communicate reliability through razor-sharp geometry rather than misty drop shadows. Panels are framed by `1px solid` `--kmo-hairline` (`#E5E0D8` Light / `#282521` Dark), while interactive inputs, buttons, and table filters step up to `--kmo-line` (`#D4CDC3` Light / `#3A352F` Dark) so focusable controls separate instantaneously from static chrome.
4. **Monospace Telemetry & Keyboard-First Accessibility**: Inspired by Kumo's Base UI primitive foundation, every switch, tab, filter chip, and CIDR input carries a visible dual-ring `.kmo-focus` halo, explicit `aria-invalid` / `role="alert"` error semantics, and strict `tabular-nums` alignment across IATA edge PoP codes (`NRT`, `FRA`, `SJC`, `IAD`), isolate CPU timings, and WAF verdicts.

---

## 2. Color & Surface Hierarchy (`tokens.css` Canonical Map)

Every color, surface layer, hairline border, and semantic telemetry token declared in `tokens.css` is authored 100% clean-room and mathematically verified to exceed WCAG 2.1 AA (`>= 4.5:1`) in both `:root` (Light) and `.dark` (Dark).

| Semantic Role                   | Token (`tokens.css`)                                             | Light (`:root`)                   | Dark (`.dark`)                    | Edge Developer Platform Usage                                                        |
| :------------------------------ | :--------------------------------------------------------------- | :-------------------------------- | :-------------------------------- | :----------------------------------------------------------------------------------- |
| **Base Application Canvas**     | `--kmo-bg`                                                       | `#faf9f7`                         | `#0c0b0a`                         | Root warm-stone / obsidian console floor with crisp structural framing               |
| **Primary Card Surface**        | `--kmo-surface`                                                  | `#ffffff`                         | `#151412`                         | Workers panels, DNS record tables, token issuance forms, top nav bar                 |
| **Elevated Overlay Surface**    | `--kmo-elevated`                                                 | `#ffffff`                         | `#1e1c19`                         | Slide-over trace inspectors, dropdown menus, elevated confirmation cards             |
| **Recessed Inset Well**         | `--kmo-recessed`                                                 | `#f2efe9`                         | `#11100e`                         | Table `<thead>` rows, segmented filter trays, skeleton loading bars                  |
| **Interactive Hover Surface**   | `--kmo-hover`                                                    | `#eae6de`                         | `#26231f`                         | Ghost/secondary button hover fills, inactive tab hover states, table row hover       |
| **Monospace Code & Trace Well** | `--kmo-code`                                                     | `#f5f2ec`                         | `#100f0d`                         | Live Edge Tail JSON trace payloads, Workers route patterns, CIDR blocks              |
| **Edge Signal Accent**          | `--kmo-signal`                                                   | `#f38020`                         | `#f38020`                         | Non-text edge routing rails, proxied DNS cloud dots, active isolate indicators       |
| **Primary Action Fill**         | `--kmo-primary`                                                  | `#c2410c`                         | `#f38020`                         | Solid primary deploy/issue CTA buttons, active proxy switches, progress tracks       |
| **Primary Hover / Active**      | `--kmo-primary-hover` / `--kmo-primary-active`                   | `#9a3412` / `#7c2d12`             | `#ff963d` / `#de6d10`             | Pointer hover and active press states on solid signal-orange buttons                 |
| **Ink on Primary Fill**         | `--kmo-on-primary`                                               | `#ffffff`                         | `#140902`                         | Guaranteed AA+ foreground ink on `--kmo-primary` across Light & Dark                 |
| **Inline Brand Action Ink**     | `--kmo-primary-ink`                                              | `#b53c0a`                         | `#ff9b47`                         | Inline links, active tabs, proxied route badges, signal-orange text labels           |
| **Soft Brand Surface & Border** | `--kmo-primary-soft` / `--kmo-primary-border`                    | `#fff3eb` / `#fdba74`             | `#2d1a0a` / `#6e3a10`             | Active navigation highlights, selected trace rows, edge-proxied badges               |
| **Primary Content Ink**         | `--kmo-ink`                                                      | `#161412`                         | `#f5f3ef`                         | Headlines, route patterns, DNS hostnames, active form values                         |
| **Secondary Body Ink**          | `--kmo-ink-secondary`                                            | `#45403a`                         | `#c9c3b8`                         | Supporting console explanations, secondary button text, rule descriptions            |
| **Muted Metadata Ink**          | `--kmo-ink-muted`                                                | `#5e5850`                         | `#a39c91`                         | Table column labels, timestamps, IATA PoP labels, input helper hints                 |
| **Disabled Chrome Ink**         | `--kmo-ink-disabled`                                             | `#948d83`                         | `#686259`                         | Strictly reserved for non-interactive disabled controls and inactive glyphs          |
| **1px Structural Hairline**     | `--kmo-hairline`                                                 | `#e5e0d8`                         | `#282521`                         | Card borders, section dividers, table horizontal row rules, grid seams               |
| **Interactive Control Line**    | `--kmo-line` / `--kmo-line-strong`                               | `#d4cdc3` / `#b8afa3`             | `#3a352f` / `#524b42`             | Input/button outlines (`line`) and pointer hover border depth (`line-strong`)        |
| **Focus Border & Dual Ring**    | `--kmo-border-focus` / `--kmo-shadow-focus`                      | `#c2410c` / `2px+4px`             | `#ff9b47` / `2px+4px`             | High-contrast double-halo keyboard focus ring across all Base UI controls            |
| **DNS / TLS Info Telemetry**    | `--kmo-info-soft` / `--kmo-info-ink` / `--kmo-info-border`       | `#edf7fd` / `#0e5a8a` / `#a8d8f5` | `#102536` / `#6ec4ff` / `#235275` | DNS-only records, TLS 1.3 handshake badges, informational system banners             |
| **Edge Healthy Success**        | `--kmo-success` / `--kmo-success-soft` / `--kmo-success-ink`     | `#157a4e` / `#ecfaf3` / `#0f6640` | `#34c27f` / `#10291d` / `#5ee0a0` | `200 OK` HTTP verdicts, healthy Anycast PoPs, active DNSSEC (`--kmo-success-border`) |
| **Rate-Limit Warning**          | `--kmo-warning` / `--kmo-warning-soft` / `--kmo-warning-ink`     | `#b45309` / `#fef7e8` / `#8a3e05` | `#f59e0b` / `#2b200c` / `#fbbf4a` | Managed challenges, cache misses, expiring certificates (`--kmo-warning-border`)     |
| **WAF Block & Destructive**     | `--kmo-danger` / `--kmo-danger-hover` / `--kmo-on-danger`        | `#c2272d` / `#a11d22` / `#ffffff` | `#c92a30` / `#d63137` / `#ffffff` | Revoke API token buttons, critical WAF block actions                                 |
| **Danger Soft Telemetry Pair**  | `--kmo-danger-soft` / `--kmo-danger-ink` / `--kmo-danger-border` | `#fef0f1` / `#b02026` / `#f7b3b7` | `#331416` / `#ff8c91` / `#6e2529` | Blocked requests (`403 WAF`), invalid CIDR alerts, origin timeout banners            |

---

## 3. Typography & CJK Discipline

Global edge engineering teams frequently read bilingual telemetry—pairing Simplified Chinese operational summaries with strict ASCII/monospace identifiers (`api.edgeloom.dev/*`, `203.0.113.0/24`, `cf-ray: 8f2a9c1b-NRT`). Typography must make both scripts effortless to scan at high density.

- **Edge Developer Sans (`--kmo-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif` — clean geometric grotesk metrics keep English technical headings and Chinese control labels balanced with zero serif fallback.
- **DNS, Route & Trace Monospace (`--kmo-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — always combined with `.kmo-tabular` (`font-variant-numeric: tabular-nums`) on millisecond cold starts (`1.4 ms`), request throughput (`1.84M req/s`), HTTP status codes (`200`, `304`, `403`), and CIDR subnets.

| Typographic Role            | Font Stack        | Size / Weight           | Line-Height | Edge Console Role                                                            |
| :-------------------------- | :---------------- | :---------------------- | :---------- | :--------------------------------------------------------------------------- |
| **Platform Hero / Metric**  | `--kmo-font-sans` | `22px–28px` / `700`     | `1.2`       | Overview headline and primary Anycast KPI figures (`-0.02em` tracking)       |
| **Panel & Inspector Title** | `--kmo-font-sans` | `14px–16px` / `600`     | `1.4`       | Console cards, rule editor headers, API token section titles                 |
| **Console Body & Forms**    | `--kmo-font-sans` | `13px–14px` / `400–500` | `1.55`      | Policy descriptions, form inputs, Zero-Trust toggles (`1.68` CJK body prose) |
| **Micro Labels & Badges**   | `--kmo-font-sans` | `11px–12px` / `500–600` | `1.4`       | Table headers, status badges, helper descriptions, region selector pills     |
| **Routes, Colos & Traces**  | `--kmo-font-mono` | `11.5px–13px` / `500`   | `1.45`      | Worker patterns, DNS records, IATA PoP codes, JSON headers (`.kmo-tabular`)  |

### Bilingual CJK & Telemetry Alignment Rules

1. **Preserve Monospace Purity for Network Identifiers**: Never mix proportional sans-serif numerals inside latency columns, DNS TTL counts, or IPv4/IPv6 CIDR inputs—always apply `--kmo-font-mono` and `.kmo-tabular`.
2. **Tight Chinese Headings, Generous Explanatory Prose**: Chinese section headings stay concise (`tracking-normal`, `font-semibold`), while explanatory security policies (e.g. mTLS / DNSSEC descriptions) use `leading-relaxed` so multi-line Chinese descriptions stay breathable above hairline dividers.
3. **Zero Truncation on Critical Verdicts**: HTTP status codes (`200`, `403`), proxy badges (`Proxied` / `DNS Only`), and PoP codes (`NRT`, `FRA`) carry `whitespace-nowrap shrink-0` so narrow screens never split status tags across two lines.

---

## 4. Layout Rhythm, Geometry & 390px Safety

Kumo layouts feel engineered, calm, and grid-locked—every panel snaps to predictable hairline boundaries and tight technical radii:

1. **Disciplined Technical Radius Ladder**:
   - `--kmo-radius-xs` (`4px`): Micro badges, HTTP status pills, IATA PoP tags, code snippets, skeleton bars.
   - `--kmo-radius-sm` (`6px`): Primary buttons, text/CIDR inputs, segmented tab switches, alert banners.
   - `--kmo-radius-md` (`8px`): Standard console cards (`<KmoPanel>`), Workers route tables, trace inspector panes.
   - `--kmo-radius-lg` (`12px`): Hero telemetry banners and elevated modal frames.
   - `--kmo-radius-pill` (`9999px`): Toggle switches (`<KmoSwitch>`) and live Edge Tail heartbeat dots.
2. **Elevation Restraint**:
   - Default panels rely on `1px solid` `--kmo-hairline` plus minimal `--kmo-shadow-low` (`0 1px 2px rgba(22,20,18,0.05)` Light / `rgba(0,0,0,0.45)` Dark).
   - Reserve `--kmo-shadow-elevated` strictly for popovers, floating drawers, and context overlays.
3. **390px & 540px Narrow-Viewport Safety**:
   - Every scene root enforces `overflow-x-hidden` and every flex/grid column declares `min-w-0` so long Workers routes (`https://edge-api.edgeloom.dev/v2/graphql/*`) or JSON trace payloads never widen the page past `390px`.
   - All multi-column Workers, DNS, and WAF tables wrap cleanly in `overflow-x-auto` with explicit minimum widths (`min-w-[620px]`), allowing horizontal pan on phones while preserving desktop alignment.
   - Split-pane inspectors (such as the Edge Tail trace list + JSON payload inspector) collapse into clean vertical stacks below `lg` (`1024px`), with wrapped filter toolbars (`flex-wrap gap-2`).

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- `EdgeLoomMark`: Clean-room geometric edge-relay prism SVG emblem powered by `--kmo-primary`, `--kmo-signal`, and `--kmo-on-primary` (zero Cloudflare trademarks).
- `KmoButton`: Five developer-console variants — `primary` (calibrated signal orange), `secondary` (recessed warm-stone / dark surface with hairline border), `outline` (crisp `--kmo-surface` with `--kmo-line` outline), `ghost` (borderless utility trigger), and `danger` (high-contrast WAF/token revocation crimson) — supporting `sm | md | lg`, `loading` (`<KmoSpinner>`), `disabled`, and `.kmo-focus`.
- `KmoBadge`: Monospace-ready semantic status badges (`brand`, `info`, `success`, `warning`, `danger`, `neutral`) with optional live indicator dot.
- `KmoPanel`: Hairline-framed semantic container (`surface` | `elevated` | `recessed`) with optional header bar and right-aligned telemetry metadata slot.
- `KmoInput`: `6px`-radius bordered control supporting monospace formatting (for CIDR blocks, hostnames, and route globs), leading icon, helper hints, and accessible `.kmo-input-error` (`aria-invalid="true"` + `role="alert"`).
- `KmoSwitch`, `KmoBanner`, `KmoSpinner`, and `KmoSkeleton`: Full 7-state coverage across Light and Dark polarities.

### Component State Matrix

| Component                   | Default                                                       | Hover                                                                     | Active / Focus-Visible                                                                | Disabled / Loading / Error                                                                         |
| :-------------------------- | :------------------------------------------------------------ | :------------------------------------------------------------------------ | :------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------- |
| **`KmoButton` (`primary`)** | `--kmo-primary` bg, `--kmo-on-primary` ink, `6px` radius      | Shifts to `--kmo-primary-hover` (`100ms`, `.kmo-ctrl`)                    | Shifts to `--kmo-primary-active`; `.kmo-focus` renders dual ring `--kmo-shadow-focus` | `disabled`: `opacity: 0.55` + `cursor-not-allowed`; `loading`: `aria-busy="true"` + `<KmoSpinner>` |
| **`KmoButton` (`outline`)** | `--kmo-surface` bg, `1px` `--kmo-line`, `--kmo-ink` ink       | Background shifts to `--kmo-hover`, border deepens to `--kmo-line-strong` | Border locks to `--kmo-border-focus` + `--kmo-shadow-focus`                           | Preserves crisp 1px edge geometry while disabled                                                   |
| **`KmoInput`**              | `--kmo-surface` bg, `1px` `--kmo-line`, `6px` radius          | Border deepens to `--kmo-line-strong` (`100ms`)                           | Border snaps to `--kmo-border-focus` + dual-ring `--kmo-shadow-focus`                 | `.kmo-input-error` applies `--kmo-danger` border + `--kmo-shadow-danger` + `role="alert"`          |
| **`KmoSwitch`**             | `--kmo-line-strong` off / `--kmo-primary` on, pill track      | Smooth `100ms` track color transition                                     | `.kmo-focus` dual halo around pill track                                              | `disabled`: muted opacity + locked thumb                                                           |
| **`KmoBadge`**              | Semantic `*-soft` bg, `1px` `*-border`, `*-ink`, `4px` radius | Stationary telemetry pill unless clickable filter                         | Clickable filter pills expose `.kmo-focus`                                            | Always guarantees `>= 5.33:1` contrast on soft tint                                                |

### Edge-Grade Motion Choreography

Cloudflare Kumo favors immediate, low-latency mechanical feedback over slow theatrical transitions:

| Token / Animation                  | Timing & Easing                                          | Role                                                                                          |
| :--------------------------------- | :------------------------------------------------------- | :-------------------------------------------------------------------------------------------- |
| `--kmo-dur-fast`                   | `100ms` `--kmo-ease-edge` (`cubic-bezier(0.2, 0, 0, 1)`) | Button fills, 1px hairline hover states, proxy switch thumb slide                             |
| `--kmo-dur-panel` + `kmo-panel-in` | `160ms` `--kmo-ease-edge`                                | Trace payload panel reveals, DNS rule drawers, validation banners                             |
| `kmo-pulse`                        | `1800ms` ease-in-out infinite                            | Single live Edge Tail status dot indicating active log streaming                              |
| `kmo-spin` / `kmo-shimmer`         | `680ms` linear / `1350ms` ease                           | Async Worker deploy spinner (`<KmoSpinner>`) and recessed loading skeletons (`<KmoSkeleton>`) |

All motion collapses automatically to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair across warm-stone Light (`:root`) and obsidian Dark (`.dark`)—including body text, muted telemetry labels, signal-orange CTAs, inline links, DNS/WAF badges, and destructive actions—is mathematically verified to exceed WCAG 2.1 AA (`>= 4.5:1`):

- **Warm-Stone Neutral Text & Surfaces (Light `:root`)**:
  - `--kmo-ink` (`#161412`) on `--kmo-surface` (`#FFFFFF`) = **`18.37:1`** (AAA), on `--kmo-bg` (`#FAF9F7`) = **`17.46:1`** (AAA), on `--kmo-recessed` (`#F2EFE9`) = **`16.01:1`** (AAA).
  - `--kmo-ink-secondary` (`#45403A`) on `#FAF9F7` = **`9.75:1`** (AAA), on `#F2EFE9` = **`8.94:1`** (AAA).
  - `--kmo-ink-muted` (`#5E5850`) on `#FFFFFF` = **`7.03:1`** (AAA), on `#FAF9F7` = **`6.68:1`** (AA+), on `#F2EFE9` = **`6.12:1`** (AA+).
- **Obsidian Neutral Text & Surfaces (Dark `.dark`)**:
  - `--kmo-ink` (`#F5F3EF`) on `--kmo-bg` (`#0C0B0A`) = **`17.74:1`** (AAA), on `--kmo-surface` (`#151412`) = **`16.61:1`** (AAA), on `--kmo-elevated` (`#1E1C19`) = **`15.34:1`** (AAA).
  - `--kmo-ink-secondary` (`#C9C3B8`) on `#151412` = **`10.50:1`** (AAA), on `#1E1C19` = **`9.70:1`** (AAA).
  - `--kmo-ink-muted` (`#A39C91`) on `#0C0B0A` = **`7.23:1`** (AAA), on `#151412` = **`6.77:1`** (AA+), on `#1E1C19` = **`6.25:1`** (AA+).
- **Signal-Orange Dual-Polarity Calibration**:
  - **Light**: `--kmo-on-primary` (`#FFFFFF`) on `--kmo-primary` (`#C2410C`) = **`5.18:1`** (AA), hover `#9A3412` = **`7.31:1`**, active `#7C2D12` = **`9.37:1`**. Inline `--kmo-primary-ink` (`#B53C0A`) on `#FFFFFF` = **`5.81:1`**, on `#FAF9F7` = **`5.52:1`**, on `--kmo-primary-soft` (`#FFF3EB`) = **`5.33:1`**.
  - **Dark**: `--kmo-on-primary` (`#140902`) on signature `--kmo-primary` (`#F38020`) = **`7.40:1`** (AAA), hover `#FF963D` = **`9.05:1`**, active `#DE6D10` = **`5.89:1`**. Inline `--kmo-primary-ink` (`#FF9B47`) on `#151412` = **`8.79:1`**, on `#1E1C19` = **`8.12:1`**, on `--kmo-primary-soft` (`#2D1A0A`) = **`7.94:1`**.
- **DNS, Health & WAF Semantic Badges**:
  - **Info (DNS/TLS)**: Light `--kmo-info-ink` (`#0E5A8A`) on `--kmo-info-soft` (`#EDF7FD`) = **`6.78:1`**; Dark `#6EC4FF` on `#102536` = **`8.21:1`**.
  - **Success (Healthy Edge)**: Light `--kmo-success-ink` (`#0F6640`) on `--kmo-success-soft` (`#ECFAF3`) = **`6.52:1`**; Dark `#5EE0A0` on `#10291D` = **`9.32:1`**.
  - **Warning (Challenge/Miss)**: Light `--kmo-warning-ink` (`#8A3E05`) on `--kmo-warning-soft` (`#FEF7E8`) = **`7.10:1`**; Dark `#FBBF4A` on `#2B200C` = **`9.62:1`**.
  - **Danger (WAF Block / Revoke)**: Light `--kmo-danger-ink` (`#B02026`) on `--kmo-danger-soft` (`#FEF0F1`) = **`6.15:1`** (Solid `--kmo-on-danger` `#FFFFFF` on `--kmo-danger` `#C2272D` = **`5.80:1`**); Dark `#FF8C91` on `#331416` = **`7.52:1`** (Solid `#FFFFFF` on `#C92A30` = **`5.44:1`**).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER render white text (`#FFFFFF`) over raw `#F38020` (`--kmo-signal`)**: `#FFFFFF` on `#F38020` measures only `2.67:1` and fails WCAG 2.1 AA. Always pair Light solid CTAs with `--kmo-primary` (`#C2410C` + `#FFFFFF`) and Dark solid CTAs with `--kmo-primary` (`#F38020` + `--kmo-on-primary` `#140902`).
2. **NEVER bypass semantic surface tokens with hardcoded hex literals or cold blue-gray Tailwind defaults**: Kumo's architectural identity depends on warm-stone (`#FAF9F7` / `#F2EFE9`) and warm-obsidian (`#0C0B0A` / `#151412` / `#1E1C19`) surfaces that flip cleanly across polarities.
3. **NEVER drown `1px` edge hairlines in consumer glassmorphism, heavy drop shadows, or glowing neon borders**: Technical credibility comes from razor-crisp `1px` `--kmo-hairline` and `--kmo-line` seams—never `backdrop-blur` fog or orange outer-glow halos.
4. **NEVER use `--kmo-ink-disabled` (`#948D83` / `#686259`) for readable headers, timestamps, or helper text**: Every legible metadata string must map to `--kmo-ink-muted` (`>= 6.12:1`).
5. **NEVER omit `overflow-x-auto` around DNS, Workers, or WAF tables**: Route globs, IPv6 records, and trace payloads must scroll cleanly inside bounded table containers without causing horizontal overflow at `390px`.
6. **NEVER embed Cloudflare trademarks or official cloud logos**: Keep all example branding anchored strictly to clean-room EdgeLoom Network (`<EdgeLoomMark>`) or the host team's own identity.
7. **NEVER allow live telemetry latency numbers or request counters to shift width**: Always enforce `--kmo-font-mono` and `.kmo-tabular` on every numeric metric, status code, and timestamp.
