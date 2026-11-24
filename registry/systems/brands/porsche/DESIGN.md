# DESIGN.md — Porsche Design System Precision Monochrome Architecture

> Unofficial clean-room open-source study grounded in the **Porsche Design System** (`designsystem.porsche.com`, `github.com/porsche-design-system/porsche-design-system`, and `porsche.com`). All vehicles, badges, and build sheets belong to the clean-room fictional marque **Stuttgart Dynamics 91** with zero Porsche crest, wordmark, or proprietary Porsche Next font files.

---

## 1. Philosophy: Monochrome Restraint & Sculpted Studio Staging

Automotive digital luxury relies on absolute subtraction. Every unnecessary color fill, rounded pill flourish, or blurred shadow steals focus from sculpted bodywork and raw performance figures:

1. **Stark Light/Dark Monochrome + Persistent Dark Studio Stage**: Light Mode sets pure `#ffffff` (`--prs-bg-canvas`) and engineered light gray `#eeeff2` (`--prs-bg-surface`) against obsidian ink `#010205` (`--prs-ink`, **`20.4:1` AAA**). Dark Mode flips to obsidian chassis `#0e0e12` and carbon `#212225` with ice-white `#fbfcff` (`19.2:1` AAA). Dramatic showroom heroes and Sport Chrono gauges sit inside a dedicated dark studio stage (`--prs-stage-bg: #0e0e12`) in both polarities so exterior paint swatches pop identically to `porsche.com`.
2. **Racing Red (`#d5001c`) Strict Restraint**: `--prs-racing-red` (`#d5001c`, AA text ink `--prs-racing-red-ink: #b80018` Light / `#ff6b7d` Dark) is NEVER used for generic marketing buttons or section backgrounds. It is reserved solely for tachometer redline arcs (`8,000–9,000 RPM`), rear LED lightbars, brake calipers, Track Mode toggles, and form validation errors.
3. **4px Precision Switchgear & 12-Column Basic Grid**: All primary actions, segmented controls, inputs, and paint swatches adhere to `--prs-radius-sm` (`4px`), structured along Porsche Design System's disciplined 12-column Basic Grid with hairline `--prs-border` technical accordions.

---

## 2. Exact Color Architecture & WCAG AA/AAA Contrast Table

| Semantic Role             | Token (`tokens.css`)                                                                 | Light Mode (`:root`)                          | Dark Mode (`.dark`)                           | Contrast & Application                                   |
| :------------------------ | :----------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- | :------------------------------------------------------- |
| **Canvas**                | `--prs-bg` / `--prs-bg-canvas`                                                       | `#ffffff`                                     | `#0e0e12`                                     | Primary gallery background                               |
| **Engineered Surface**    | `--prs-bg-surface` / `--prs-bg-elevated`                                             | `#eeeff2` / `#f7f7f9`                         | `#212225` / `#2b2c31`                         | Spec cards, configurator rails, table headers            |
| **Subtle / Hover**        | `--prs-bg-subtle` / `--prs-bg-hover`                                                 | `#e5e7eb` / `rgba(1,2,5,0.06)`                | `#33353b` / `rgba(251,252,255,0.08)`          | Switch tracks, skeleton shimmer, row hover               |
| **Dark Studio Stage**     | `--prs-stage-bg` / `--prs-stage-surface`                                             | `#0e0e12` / `#1a1b20`                         | `#07070a` / `#16171c`                         | Full-bleed coupe hero, Sport Chrono & lap telemetry      |
| **Stage Ink / Border**    | `--prs-stage-ink` / `--prs-stage-muted` / `--prs-stage-border`                       | `#fbfcff` / `#a3a6b2` / `#2c2e36`             | `#fbfcff` / `#9fa2af` / `#2a2c34`             | High-contrast stage typography (`> 7.5:1`)               |
| **Primary Ink**           | `--prs-ink`                                                                          | `#010205`                                     | `#fbfcff`                                     | Model titles & telemetry numerals (`20.4:1` / `19.2:1`)  |
| **Secondary / Muted Ink** | `--prs-ink-secondary` / `--prs-ink-muted`                                            | `#3b3d44` / `#555861`                         | `#cfd1d8` / `#989ba6`                         | Editorial prose & WLTP footnotes (`7.1:1` / `6.9:1` AA+) |
| **Inverted Primary CTA**  | `--prs-cta-bg` / `--prs-cta-bg-hover` / `--prs-cta-fg`                               | `#010205` / `#26282e` / `#fbfcff`             | `#fbfcff` / `#d8dae2` / `#010205`             | Unmistakable high-contrast 4px primary buttons           |
| **Reserved Racing Red**   | `--prs-racing-red` / `--prs-racing-red-ink` / `--prs-racing-red-soft`                | `#d5001c` / `#b80018` / `rgba(213,0,28,0.1)`  | `#d5001c` / `#ff6b7d` / `rgba(213,0,28,0.22)` | Redline tachometer, calipers, Track mode & errors        |
| **Status Semantics**      | `--prs-success-ink` / `--prs-warning-ink` / `--prs-info-ink`                         | `#12610b` / `#755800` / `#1d4ec2`             | `#7ae072` / `#fbd970` / `#92b4ff`             | Build stages, PTS review, OTA telemetry tags             |
| **Borders & Focus**       | `--prs-border` / `--prs-border-strong` / `--prs-border-focus` / `--prs-border-error` | `#d8d9de` / `#6b6d76` / `#1a44ea` / `#d5001c` | `#34363d` / `#626570` / `#6893ff` / `#ff4d63` | Hairline spec tables & 2px focus halo                    |

---

## 3. Typography, Fluid Scale & Tabular Telemetry

- **Display Headings (`--prs-font-display`)**: `"Space Grotesk", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — clean-room wide-shouldered geometric counterpart to **Porsche Next**. Never apply faux italics or thin hairlines to primary automotive headlines.
- **UI & Specification Body (`--prs-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — calm, disciplined legibility across pricing breakdowns, accordions, and factory option sheets.
- **Telemetry & Commission Monospace (`--prs-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — paired with `.prs-tabular` (`tabular-nums`) for `0–100 km/h`, `9,000 RPM`, lap splits, and `SD91-2026` build codes.

---

## 4. Official Component Grammar & Motion Damping

- **Core Primitives (`primitives.tsx`)**:
  - `PorscheHeader` — Architectural uppercase wide-tracked top bar (`STUTTGART DYNAMICS`) with hairline underline active state.
  - `CoupeSilhouetteSvg` — Multi-layered studio fastback profile with metallic sheen gradient, cross-drilled brake discs, 6-piston calipers, and togglable swan-neck motorsport wing.
  - `PorscheChronoDial` — Central 9,000 RPM tachometer with redline arc, animated damped needle, PDK shift ms, and exhaust dB readouts.
  - `PorscheSegmentedControl` & `PorscheAccordion` — Exact clean-room counterparts to PDS `p-segmented-control` and `p-accordion`.
- **Official PDS Motion Damping**: `--prs-dur-short` (`250ms`), `--prs-dur-moderate` (`400ms`), `--prs-dur-long` (`600ms`) along `--prs-ease-base`, `--prs-ease-in`, and `--prs-ease-out`. Strictly non-overshooting; collapses under `prefers-reduced-motion: reduce`.

---

## 5. Interactive States & Anti-Slop Redlines

- **7-State Coverage**: All buttons, segmented toggles, paint swatches, accordions, inputs, and switches implement default, hover, active, focus-visible (`--prs-shadow-focus`), disabled, loading (`<PorscheSpinner>` / `<PorscheSkeleton>`), and error (`.prs-input-error` + `aria-invalid` + `role="alert"`).
- **Anti-Slop Redlines**:
  - **NEVER** turn Racing Red (`#d5001c`) into the default CTA button fill — primary buttons MUST stay stark obsidian/ice monochrome (`--prs-cta-bg` / `--prs-cta-fg`).
  - **NEVER** use bubbly pill radii (`rounded-full`) on primary automotive CTAs or configurator cards — preserve sharp `4px` (`--prs-radius-sm`) switchgear geometry.
  - **NEVER** leak internal QA/design-system copy into automotive product screens — display real vehicle telemetry, WLTP notes, and option codes.
  - **NEVER** include Porsche Crest graphics or Porsche Next font files — use clean-room `StuttgartMark` and _Stuttgart Dynamics 91_.
