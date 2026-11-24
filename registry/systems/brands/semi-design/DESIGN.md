# DESIGN.md — Semi Design Enterprise System (Clean-Room Specification)

> Unofficial clean-room open-source study inspired by **ByteDance Semi Design** (`github.com/DouyinFE/semi-design` and `semi.design`): cool neutral `#ffffff` / `#f9f9f9` light surfaces, stepped `#16161a` / `#232429` / `#2e3038` dark elevation, the 4-step translucent fill ladder (`rgba(46, 50, 56, 0.05..0.13)`), Royal Blue `#0064fa` (`#6eb8ff` in dark mode), crisp `3px–6px` enterprise control geometry, collapsible navigation shells, AI ops dialogue patterns, and scoped multi-skin DSM theming. All product examples use the fictional **OrbitAdmin Console (星环企业中台)** with zero proprietary trademarks.

---

## 1. Visual Philosophy & Enterprise Grammar

Semi Design evolved inside massive B2B and B2C operational platforms (finance settlement, multi-tenant IAM, content moderation, and AI workflow consoles) where operators scan dense tables, compare status badges, and switch between multiple business-line portals within a single day. Four structural disciplines define the language:

1. **Translucent Neutral Depth Instead of Border Soup**: Rather than wrapping every input, chip, and button in opaque gray boxes, controls climb a 4-step alpha ladder (`--smi-fill-0` -> `--smi-fill-1` -> `--smi-fill-2` -> `--smi-fill-3`). Because alpha blends naturally over whatever surface sits underneath, identical control markup harmonizes automatically across `#ffffff` cards, `#f9f9f9` workspaces, and `#232429` / `#2e3038` dark surfaces.
2. **Crisp 3px–6px Control Geometry**: Sharp-yet-approachable corners (`--smi-radius-xs` `3px`, `--smi-radius-sm` `4px`, `--smi-radius-md` `6px`, `--smi-radius-lg` `8px`) align tightly inside 12-column operational layouts, multi-select tables, and collapsible side navigation rails.
3. **Scoped Multi-Skin Architecture (DSM)**: A single container class (`.smi-skin-teal` or `.smi-skin-indigo`) overrides `--smi-primary`, `--smi-primary-hover`, `--smi-primary-active`, `--smi-primary-soft`, `--smi-primary-soft-hover`, `--smi-primary-border`, `--smi-border-focus`, and `--smi-shadow-focus` without duplicating neutral grays, typography, or layout code.
4. **Progressive Disclosure via Navigation + SideSheet Drawers**: Top-level navigation stays anchored in a collapsible left rail while bulk tables remain flat and scannable; deep inspection details, policy diffs, and sign-off timelines reveal inside right-anchored drawers (`--smi-bg-drawer`).

---

## 2. Complete Color & Surface Token Architecture

### 2.1 Surfaces, Fills & Ink (`:root` vs `.dark`)

| Semantic Role        | CSS Variable          | Light (`:root`)           | Dark (`.dark`)              | Usage                                          |
| :------------------- | :-------------------- | :------------------------ | :-------------------------- | :--------------------------------------------- |
| **Base Background**  | `--smi-bg`            | `#ffffff`                 | `#16161a`                   | Document base layer                            |
| **Workspace Canvas** | `--smi-bg-canvas`     | `#f9f9f9`                 | `#16161a`                   | Outer console backdrop & page shell            |
| **Primary Surface**  | `--smi-bg-surface`    | `#ffffff`                 | `#232429`                   | Cards, navigation rail, data tables, headers   |
| **Elevated Surface** | `--smi-bg-elevated`   | `#ffffff`                 | `#2e3038`                   | Popovers, floating toolbars, toast banners     |
| **Drawer Surface**   | `--smi-bg-drawer`     | `#ffffff`                 | `#232429`                   | Right-hand workflow approval SideSheet         |
| **Fill 0 (Subtle)**  | `--smi-fill-0`        | `rgba(46, 50, 56, 0.05)`  | `rgba(255, 255, 255, 0.06)` | Input resting well, table header/hover tint    |
| **Fill 1 (Control)** | `--smi-fill-1`        | `rgba(46, 50, 56, 0.08)`  | `rgba(255, 255, 255, 0.10)` | Tertiary buttons, neutral tags, progress track |
| **Fill 2 (Hover)**   | `--smi-fill-2`        | `rgba(46, 50, 56, 0.105)` | `rgba(255, 255, 255, 0.14)` | Hovered neutral controls & inactive chart bars |
| **Fill 3 (Active)**  | `--smi-fill-3`        | `rgba(46, 50, 56, 0.13)`  | `rgba(255, 255, 255, 0.19)` | Pressed neutral state & dense selection chips  |
| **Primary Ink**      | `--smi-ink`           | `#1c1f23`                 | `#f9f9f9`                   | Headings, table labels, primary inputs         |
| **Secondary Ink**    | `--smi-ink-secondary` | `rgba(28, 31, 35, 0.78)`  | `rgba(249, 249, 249, 0.78)` | Body copy, AI dialogue prose, drawer summaries |
| **Muted Ink**        | `--smi-ink-muted`     | `rgba(28, 31, 35, 0.66)`  | `rgba(249, 249, 249, 0.66)` | Column headers, timestamps, field metadata     |
| **Disabled Ink**     | `--smi-ink-disabled`  | `rgba(28, 31, 35, 0.35)`  | `rgba(249, 249, 249, 0.34)` | Inactive controls & locked states              |
| **Hairline Border**  | `--smi-border`        | `rgba(28, 31, 35, 0.08)`  | `rgba(255, 255, 255, 0.09)` | Card frames, table row dividers, rail dividers |
| **Strong Border**    | `--smi-border-strong` | `rgba(28, 31, 35, 0.16)`  | `rgba(255, 255, 255, 0.18)` | Outlined inputs, active selects, code blocks   |
| **Modal Scrim**      | `--smi-scrim`         | `rgba(22, 22, 26, 0.42)`  | `rgba(8, 8, 12, 0.68)`      | Backdrop overlay behind drawers & dialogs      |

### 2.2 Brand Accent & Semantic Status Tokens

| Role               | Tokens                                                                                                          | Light (`:root`)                   | Dark (`.dark`)                    | Notes                                                |
| :----------------- | :-------------------------------------------------------------------------------------------------------------- | :-------------------------------- | :-------------------------------- | :--------------------------------------------------- |
| **Primary Brand**  | `--smi-primary` / `--smi-primary-hover` / `--smi-primary-active`                                                | `#0064fa` / `#0052cc` / `#0042a8` | `#6eb8ff` / `#8ac6ff` / `#54a9ff` | Default Royal Blue CTA & active selection            |
| **Primary Tint**   | `--smi-primary-soft` / `--smi-primary-soft-hover` / `--smi-primary-border`                                      | `9%` / `15%` / `34%` blue         | `16%` / `24%` / `42%` sky blue    | Selected table rows, active nav items, banners       |
| **Ink on Primary** | `--smi-ink-on-primary`                                                                                          | `#ffffff`                         | `#0b1626`                         | Flips to deep ink in dark mode for crisp legibility  |
| **Success**        | `--smi-success` / `--smi-success-soft` / `--smi-success-ink`                                                    | `#00b365` / `10%` / `#007a45`     | `#3dd68c` / `16%` / `#6ee7b0`     | Approved rows, healthy SLAs, completion toasts       |
| **Warning**        | `--smi-warning` / `--smi-warning-soft` / `--smi-warning-ink`                                                    | `#fc8800` / `12%` / `#944800`     | `#ffae42` / `16%` / `#ffc978`     | Approaching SLA cutoffs, pending gate banners        |
| **Danger**         | `--smi-danger` / `--smi-danger-soft` / `--smi-danger-ink` / `--smi-border-danger`                               | `#f93920` / `10%` / `#c92512`     | `#ff6b57` / `16%` / `#ff9485`     | Blocked releases, validation errors, destructive CTA |
| **Info & Purple**  | `--smi-info` / `--smi-info-soft` / `--smi-info-ink` / `--smi-purple` / `--smi-purple-soft` / `--smi-purple-ink` | `#0077fa` & `#6c47ff`             | `#54a9ff` & `#a78bfa`             | Standard threads, escalations, AI tags               |

### 2.3 Scoped Multi-Skin Presets

- **Default (`:root` / `.dark`)**: Royal Blue (`#0064fa` Light / `#6eb8ff` Dark) for core enterprise & treasury portals.
- **Feishu Teal (`.smi-skin-teal`)**: Collaboration Teal (`#007a6d` Light / `#2dd4bf` Dark with `#06211e` on-primary ink) for knowledge & workflow portals.
- **Studio Indigo (`.smi-skin-indigo`)**: Engineering Indigo (`#4f46e5` Light / `#a5b4fc` Dark with `#11102e` on-primary ink) for AI & platform studios.

### 2.4 WCAG 2.1 AA Contrast Verification

| Foreground / Background Pair                                                     | Light Ratio | Dark Ratio | Standard |
| :------------------------------------------------------------------------------- | :---------- | :--------- | :------- |
| Primary Ink (`--smi-ink`) on Surface (`--smi-bg-surface`)                        | `16.4:1`    | `14.5:1`   | AAA      |
| Primary Ink (`--smi-ink`) on Canvas (`--smi-bg-canvas`)                          | `15.6:1`    | `17.2:1`   | AAA      |
| Muted Ink (`--smi-ink-muted`) on Surface (`--smi-bg-surface`)                    | `5.3:1`     | `5.7:1`    | AA       |
| Ink on Primary (`--smi-ink-on-primary`) on `--smi-primary`                       | `4.8:1`     | `8.9:1`    | AA / AAA |
| Semantic Tag Inks (`--smi-success-ink`, `--smi-warning-ink`, `--smi-danger-ink`) | `>= 5.1:1`  | `>= 6.8:1` | AA       |

---

## 3. Typography, Tabular Rhythm & Density

- **UI Sans (`--smi-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Guarantees uniform x-height and crisp Simplified Chinese rendering at `12px–14px` dense table sizes without Songti serif fallback.
- **Technical Monospace (`--smi-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Used strictly for order IDs (`REQ-4082`), tenant slugs (`orbit-apac-fin`), YAML/JSON policy snippets, and audit hashes.
- **Type Scale**:
  - Console Page Header: `16px–20px`, `700` weight, `-0.02em` tracking.
  - KPI Figure: `24px`, `700` weight, `.smi-tabular` (`font-variant-numeric: tabular-nums`).
  - Table Cell / Dialogue Copy: `12px–13px`, `500–600` weight for identifiers, `400` weight with `1.55` line-height for body prose.
  - Micro Badges & Column Headers: `11px`, `600` weight in `--smi-ink-muted`.

---

## 4. Geometry, Elevation & Layout Grammar

- **Radius Scale**:
  - `--smi-radius-xs` (`3px`): Tags, checkboxes, progress fills, inline shortcuts.
  - `--smi-radius-sm` (`4px`): Buttons, inputs, segmented switches, navigation items, toast banners.
  - `--smi-radius-md` (`6px`): Cards, data tables, AI dialogue cards, SideSheet drawers.
  - `--smi-radius-lg` (`8px`): Top-level dialogs and modal overlays.
- **Elevation Hierarchy**:
  - Resting cards use `--smi-shadow-card` (crisp hairline border + 1px whisper shadow) rather than heavy diffused blur.
  - Popovers, notification menus, floating bulk action bars, and toasts elevate to `--smi-shadow-elevated`.
  - Keyboard focus rings use `--smi-border-focus` + `--smi-shadow-focus` (`2px` outer halo); invalid fields switch to `--smi-border-danger` + `--smi-shadow-danger`.
- **Shell Grammar**: Collapsible `224px` -> `64px` left navigation rail paired with a `56px` utility header (`Search`, multi-skin switcher, notification menu, primary CTA), optional dismissible top banner, and 12-column responsive content grid (`min-w-0` on every column to prevent horizontal overflow at `390px`).

---

## 5. Motion Choreography & Restraint

| Token                 | Value                            | Purpose                                                                                  |
| :-------------------- | :------------------------------- | :--------------------------------------------------------------------------------------- |
| `--smi-dur-fast`      | `120ms`                          | Translucent fill step transitions (`--smi-fill-0` -> `--smi-fill-2`) on rows and buttons |
| `--smi-dur-base`      | `180ms`                          | Skin accent crossfades, filter switches, alert & toast entrance (`.smi-fade-up`)         |
| `--smi-dur-drawer`    | `220ms`                          | SideSheet drawer slide entrance (`.smi-drawer-in`)                                       |
| `--smi-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)`     | Crisp non-bouncing enterprise control deceleration                                       |
| `--smi-ease-drawer`   | `cubic-bezier(0.32, 0.72, 0, 1)` | Smooth physical slide for right-hand drawers                                             |

All motion honors `@media (prefers-reduced-motion: reduce)` by collapsing durations to `0.01ms`.

---

## 6. Interactive Boundaries & Anti-Slop Redlines

- **7-State Interactive Contract**: Every control explicitly handles default, hover, active press, keyboard `:focus-visible`, disabled, async loading (`SemiSpinner` / `SemiSkeleton`), and inline validation error (`.smi-input-error` + `aria-invalid="true"` + `role="alert"`).
- **Zero Dead Controls**: Every header CTA, filter chip, chart bar, notification bell, business-line card, and AI suggestion button MUST trigger real state feedback.
- **Empty-State Recovery**: Filtered queues and tables MUST provide a clear empty state with a single-click reset button.
- **NEVER** put pure white text on bright dark-mode primary accents (`#6eb8ff`, `#2dd4bf`, `#a5b4fc`) — always pair with `--smi-ink-on-primary`.
- **NEVER** turn Semi's crisp `3px–6px` enterprise controls into `9999px` consumer pill buttons or neon gradient glassmorphism.
- **NEVER** embed self-referential spec copy (`WCAG`, contrast ratios, or CSS variable audits) inside business-facing console screens.
